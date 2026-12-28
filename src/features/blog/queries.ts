import { cacheService } from '@/shared/infra/services/CacheService';

import { GetPostByIdUseCase, GetPostsUseCase } from './application/usecases';
import { Post } from './domain/entities/Post';
import FilePostRepo from './infra/FilePostRepo';

// Composition root: one repository + one cache, wired once at module scope.
const postRepository = new FilePostRepo();
const getPostsUseCase = new GetPostsUseCase(postRepository, cacheService);
const getPostByIdUseCase = new GetPostByIdUseCase(postRepository, cacheService);

export function getPosts(): Promise<Post[]> {
  return getPostsUseCase.execute();
}

export function getPostById(id: string): Promise<Post | null> {
  return getPostByIdUseCase.execute(id);
}
