import { connectRedisClient, RedisClient } from '../redis-client';

export const DEFAULT_CACHE_TTL_SECONDS = 3600; // 1 hour

export interface CacheService {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, options?: { ttl?: number }): Promise<void>;
  getOrSet<T>(key: string, fetcher: () => Promise<T>, options?: { ttl?: number }): Promise<T>;
  delete(key: string): Promise<void>;
}

function reportCacheError(operation: string, error: unknown): void {
  console.error(`Cache ${operation} error:`, error);
}

/** How long to wait before retrying a failed Redis connection. */
const REDIS_RETRY_COOLDOWN_MS = 30_000;

export class RedisCacheService implements CacheService {
  private client: RedisClient | null = null;
  private connecting: Promise<RedisClient> | null = null;
  private lastConnectFailedAt = 0;
  /** Single-flight dedupe: concurrent cold-cache fetches share one fetcher run. */
  private inflight = new Map<string, Promise<unknown>>();

  constructor(private redisUrl?: string) {}

  private async getClient(): Promise<RedisClient> {
    if (this.client) {
      return this.client;
    }
    if (Date.now() - this.lastConnectFailedAt < REDIS_RETRY_COOLDOWN_MS) {
      throw new Error('Redis unavailable (cooldown)');
    }
    // Dedupe concurrent connect attempts onto one promise.
    this.connecting ??= connectRedisClient(this.redisUrl).then(
      (client) => {
        this.client = client;
        return client;
      },
      (error) => {
        this.lastConnectFailedAt = Date.now();
        throw error;
      }
    );
    try {
      return await this.connecting;
    } finally {
      this.connecting = null;
    }
  }

  async get<T>(key: string): Promise<T | null> {
    try {
      const client = await this.getClient();
      const value = await client.get(key);
      // Plain JSON round-trip — rehydrating domain types (e.g. Dates) is the
      // consumer's job, the generic cache must not know about them.
      return value ? (JSON.parse(value) as T) : null;
    } catch (error) {
      reportCacheError('get', error);
      return null;
    }
  }

  async set<T>(key: string, value: T, options?: { ttl?: number }): Promise<void> {
    try {
      const client = await this.getClient();
      await client.set(key, JSON.stringify(value), { EX: options?.ttl ?? DEFAULT_CACHE_TTL_SECONDS });
    } catch (error) {
      reportCacheError('set', error);
    }
  }

  /**
   * Read-through cache helper: returns the cached value when present,
   * otherwise runs `fetcher` and caches the result. Null/undefined results
   * are not cached so a missing entity keeps hitting the source.
   */
  async getOrSet<T>(key: string, fetcher: () => Promise<T>, options?: { ttl?: number }): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== null) {
      return cached;
    }
    const existing = this.inflight.get(key) as Promise<T> | undefined;
    if (existing) {
      return existing;
    }
    const pending = (async () => {
      try {
        const value = await fetcher();
        if (value !== null && value !== undefined) {
          await this.set(key, value, options);
        }
        return value;
      } finally {
        this.inflight.delete(key);
      }
    })();
    this.inflight.set(key, pending);
    return pending;
  }

  async delete(key: string): Promise<void> {
    try {
      const client = await this.getClient();
      await client.del(key);
    } catch (error) {
      reportCacheError('delete', error);
    }
  }
}

/** Shared cache instance for all server-side use cases. */
export const cacheService = new RedisCacheService();
