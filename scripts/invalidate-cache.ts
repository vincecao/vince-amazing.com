import dotenv from 'dotenv';

import { connectRedisClient } from '../src/shared/infra/redis-client';

dotenv.config();

// Cache keys from GetPostsUseCase and GetPostByIdUseCase
const CACHE_KEYS = {
  ALL_POSTS: 'blog:all_posts',
  POSTS_PATTERN: 'blog:post:*',
} as const;

/** Simple posts cache invalidation for build process */
async function invalidatePostsCaches(): Promise<void> {
  const client = await connectRedisClient();

  try {
    console.log('🚀 Invalidating posts cache...');
    let totalCleared = 0;

    // Clear all posts cache
    const allPostsDeleted = await client.del(CACHE_KEYS.ALL_POSTS);
    if (allPostsDeleted > 0) {
      console.log(`✅ Cleared all posts cache: ${CACHE_KEYS.ALL_POSTS}`);
      totalCleared += allPostsDeleted;
    }

    // Clear individual post caches
    const postKeys = await client.keys(CACHE_KEYS.POSTS_PATTERN);
    if (postKeys.length > 0) {
      const individualDeleted = await client.del(postKeys);
      console.log(`✅ Cleared individual post caches: ${individualDeleted} entries`);
      totalCleared += individualDeleted;
    }

    if (totalCleared === 0) {
      console.log('📝 No post caches found to clear.');
    } else {
      console.log(`📊 Total cache entries cleared: ${totalCleared}`);
    }
    console.log('✅ Cache invalidation completed!');
  } finally {
    await client.close();
  }
}

// Run if called directly
if (require.main === module) {
  invalidatePostsCaches().catch((error) => {
    // Non-fatal: cache invalidation is best-effort during builds (e.g. Redis may be unavailable on CI/Vercel)
    console.warn('⚠️ Cache invalidation skipped:', error);
    process.exit(0);
  });
}
