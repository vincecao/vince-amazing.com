import { CacheService } from '@/shared/infra/services/CacheService';

import { Photo } from '../domain/entities/Photo';
import { PhotoRepository } from '../domain/interfaces/PhotoRepository';

export class GetPhotosUseCase {
  private readonly CACHE_KEY = 'flickr:publicPhotos';

  constructor(
    private photoRepository: PhotoRepository,
    private cacheService: CacheService
  ) {}

  async execute(): Promise<Photo[]> {
    try {
      return await this.cacheService.getOrSet(this.CACHE_KEY, () => this.photoRepository.getPublicPhotos());
    } catch (error) {
      console.error('Failed to get photos:', error);
      throw new Error('Unable to retrieve photos');
    }
  }
}
