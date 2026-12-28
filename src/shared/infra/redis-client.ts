import { RedisClientType, createClient } from 'redis';

export type RedisClient = RedisClientType;

const REDIS_CONNECT_TIMEOUT_MS = 3000;
/** Socket-level connect cap: slightly under the caller timeout so the socket is destroyed first. */
const REDIS_SOCKET_CONNECT_TIMEOUT_MS = 2500;

/**
 * Create and connect a redis client with a bounded timeout — an unreachable
 * redis must fail fast instead of hanging the caller. Shared by the cache
 * service and one-off scripts (e.g. cache invalidation at build time).
 */
export async function connectRedisClient(redisUrl: string | undefined = process.env.REDIS_URL): Promise<RedisClient> {
  const client: RedisClientType = createClient({
    url: redisUrl,
    socket: {
      connectTimeout: REDIS_SOCKET_CONNECT_TIMEOUT_MS,
      // Never give up after an established connection drops: capped backoff keeps
      // retrying in the background so a transient outage can't silently disable
      // caching for the process lifetime. The initial connect is still bounded
      // by the timeout race below.
      reconnectStrategy: (retries) => Math.min(100 * retries, 3000),
    },
  });
  const { promise: timeout, reject: rejectTimeout } = Promise.withResolvers<never>();
  const timer = setTimeout(() => rejectTimeout(new Error('Redis connect timeout')), REDIS_CONNECT_TIMEOUT_MS);
  try {
    await Promise.race([client.connect(), timeout]);
  } catch (error) {
    try {
      await client.close();
    } catch {
      // client never connected — nothing to close
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
  return client;
}
