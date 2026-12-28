import { CacheService } from '@/shared/infra/services/CacheService';

import { Post } from '../domain/entities/Post';
import { PostRepository } from '../domain/interfaces/PostRepository';

/**
 * Rehydrates dates after the cache's JSON round-trip — a cache hit carries
 * ISO strings, a miss carries real Dates; normalizing here keeps the domain
 * type honest regardless of which path produced the post.
 */
function rehydratePost(post: Post): Post {
  return { ...post, publishedAt: new Date(post.publishedAt) };
}

export class GetPostsUseCase {
  private readonly CACHE_KEY = 'blog:all_posts';

  constructor(
    private postRepository: PostRepository,
    private cacheService: CacheService
  ) {}

  async execute(): Promise<Post[]> {
    try {
      const posts = await this.cacheService.getOrSet(this.CACHE_KEY, () => this.postRepository.getAllPosts());
      // Business logic: sort by date, newest first
      return posts.map(rehydratePost).toSorted((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    } catch (error) {
      console.error('Failed to get posts:', error);
      throw new Error('Unable to retrieve posts');
    }
  }
}

export class GetPostByIdUseCase {
  constructor(
    private postRepository: PostRepository,
    private cacheService: CacheService
  ) {}

  async execute(id: string): Promise<Post | null> {
    if (!id || id.trim() === '') {
      throw new Error('Post ID is required');
    }

    try {
      const post = await this.cacheService.getOrSet(`blog:post:${id}`, () => this.postRepository.getPostById(id));
      return post ? rehydratePost(post) : null;
    } catch (error) {
      console.error('Failed to get post by id:', error);
      throw new Error('Unable to retrieve post');
    }
  }
}
