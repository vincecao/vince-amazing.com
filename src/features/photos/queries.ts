import { cacheService } from '@/shared/infra/services/CacheService';

import { GetPhotosUseCase } from './application/usecases';
import { Photo } from './domain/entities/Photo';
import FlickrPhotoRepo from './infra/FlickrPhotoRepo';

// Composition root: one repository + one cache, wired once at module scope.
const getPhotosUseCase = new GetPhotosUseCase(new FlickrPhotoRepo(), cacheService);

export function getPhotos(): Promise<Photo[]> {
  return getPhotosUseCase.execute();
}
