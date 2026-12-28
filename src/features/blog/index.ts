// Domain exports
export { type Post as PostData } from './domain/entities/Post';
export { type PostRepository } from './domain/interfaces/PostRepository';

// Application exports
export { GetPostsUseCase, GetPostByIdUseCase } from './application/usecases';
export { getPosts, getPostById } from './queries';

// Infrastructure exports
export { default as FilePostRepo } from './infra/FilePostRepo';

// Presentation exports
export { default as PostAdapter, type PostElement, type PostEntry } from './presentation/adapters/PostAdapter';
export { default as Posts } from './presentation/components/Posts';
export { default as Post } from './presentation/components/Post';
