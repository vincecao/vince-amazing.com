import { RedisClientType, createClient } from 'redis';

const REDIS_CONNECT_TIMEOUT_MS = 3000;
/** Socket-level connect cap: slightly under the caller timeout so the socket is destroyed first. */
const REDIS_SOCKET_CONNECT_TIMEOUT_MS = 2500;
/** How long to wait before retrying a failed Redis connection. */
const REDIS_RETRY_COOLDOWN_MS = 30_000;

/**
 * Connects a Redis client with a bounded timeout.
 * On failure the client is disconnected and the error rethrown so callers
 * can degrade gracefully (e.g. builds without Redis).
 */
export async function connectRedisClient(url?: string): Promise<RedisClientType> {
  const client: RedisClientType = createClient({
    url,
    socket: {
      connectTimeout: REDIS_SOCKET_CONNECT_TIMEOUT_MS,
      reconnectStrategy: (retries) => (retries > 2 ? new Error('Redis reconnect limit') : 100 * retries),
    },
  });
  const { promise: timeout, reject: rejectTimeout } = Promise.withResolvers<never>();
  const timer = setTimeout(() => rejectTimeout(new Error('Redis connect timeout')), REDIS_CONNECT_TIMEOUT_MS);
  try {
    await Promise.race([client.connect(), timeout]);
  } catch (error) {
    try { await client.disconnect(); } catch { /* ignore */ }
    throw error;
  } finally {
    clearTimeout(timer);
  }
  return client;
}

export interface CacheService {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, options?: { ttl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
}

export class RedisCacheService implements CacheService {
  private client: RedisClientType | null = null;

  constructor(
    private redisUrl?: string,
    private defaultTtl: number = 3600 // 1 hour default
  ) {}

  private connecting: Promise<RedisClientType> | null = null;
  private lastConnectFailedAt = 0;

  private async getClient(): Promise<RedisClientType> {
    if (this.client) {
      return this.client;
    }
    const now = Date.now();
    if (now - this.lastConnectFailedAt < REDIS_RETRY_COOLDOWN_MS) {
      throw new Error('Redis connection unavailable');
    }
    // Single-flight: concurrent cold callers share one connect attempt
    this.connecting ??= connectRedisClient(this.redisUrl || process.env.REDIS_URL)
      .then((client) => {
        this.client = client;
        return client;
      })
      .catch((error) => {
        this.lastConnectFailedAt = Date.now();
        throw error;
      })
      .finally(() => {
        this.connecting = null;
      });
    return this.connecting;
  }

  private reviveDates(key: string, value: any): any {
    // Convert ISO date strings back to Date objects
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
      return new Date(value);
    }
    return value;
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const client = await this.getClient();
      const value = await client.get(key);
      return value ? JSON.parse(value, this.reviveDates) : null;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  async set<T>(key: string, value: T, options?: { ttl?: number }): Promise<void> {
    try {
      const client = await this.getClient();
      const ttl = options?.ttl || this.defaultTtl;
      await client.set(key, JSON.stringify(value), { EX: ttl });
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  async delete(key: string): Promise<void> {
    try {
      const client = await this.getClient();
      await client.del(key);
    } catch (error) {
      console.error('Cache delete error:', error);
    }
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.disconnect();
      this.client = null;
    }
    this.lastConnectFailedAt = 0;
  }
} 