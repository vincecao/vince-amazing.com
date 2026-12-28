import { RedisClientType, createClient } from 'redis';

export type RedisClient = RedisClientType;

/**
 * Create and connect a redis client. Shared by the cache service and
 * one-off scripts (e.g. cache invalidation at build time).
 */
export async function connectRedisClient(redisUrl: string | undefined = process.env.REDIS_URL): Promise<RedisClient> {
  const client = createClient({ url: redisUrl });
  await client.connect();
  return client;
}
