import { ofetch } from 'ofetch';

import { Photo } from '../domain/entities/Photo';
import { PhotoRepository } from '../domain/interfaces/PhotoRepository';

type FlickrPhoto = {
  id: string;
  url_h: string;
  height_h: number;
  width_h: number;
  url_l: string;
  height_l: number;
  width_l: number;
  url_c: string;
  height_c: number;
  width_c: number;
};

type FlickrResponse = {
  photos: {
    photo: FlickrPhoto[];
    pages: number;
  };
};

export default class FlickrPhotoRepo implements PhotoRepository {
  private readonly FILTER_REST_URL = 'https://www.flickr.com/services/rest/';
  private readonly apiKey: string;
  private readonly userId: string;

  constructor(apiKey: string | undefined = process.env.FLICKR_API_KEY, userId: string | undefined = process.env.FLICKR_USER_ID) {
    if (!apiKey) {
      throw new Error('Flickr API key is required');
    }
    if (!userId) {
      throw new Error('Flickr User ID is required');
    }

    this.apiKey = apiKey;
    this.userId = userId;
  }

  async getPublicPhotos(): Promise<Photo[]> {
    try {
      const flickrPhotos = await this.getAllPhotos();
      // Flickr omits sizes larger than the original — photos without a complete
      // `c` spec can't satisfy the Photo contract (next/image requires concrete
      // dimensions), so drop them at the boundary instead of crashing downstream.
      return flickrPhotos.filter((flickrPhoto) => flickrPhoto.url_c && flickrPhoto.width_c && flickrPhoto.height_c).map((flickrPhoto) => ({
        id: flickrPhoto.id,
        h: { height: flickrPhoto.height_h, width: flickrPhoto.width_h, url: flickrPhoto.url_h },
        l: { height: flickrPhoto.height_l, width: flickrPhoto.width_l, url: flickrPhoto.url_l },
        c: { height: flickrPhoto.height_c, width: flickrPhoto.width_c, url: flickrPhoto.url_c },
      }));
    } catch (error) {
      console.error('FlickrPhotoRepository error:', error);
      throw new Error('Failed to fetch photos from Flickr');
    }
  }

  /**
   * Fetches page 1 first to learn the total page count, then fans out the
   * remaining pages concurrently instead of paging strictly serially.
   */
  private async getAllPhotos(): Promise<FlickrPhoto[]> {
    const first = await this.getPhotosPage(1);
    const { photo, pages } = first.photos;

    if (pages <= 1) {
      return photo;
    }

    const rest = await Promise.all(
      Array.from({ length: pages - 1 }, (_, i) => this.getPhotosPage(i + 2))
    );

    const all: FlickrPhoto[] = [...photo];
    for (const response of rest) {
      all.push(...response.photos.photo);
    }
    return all;
  }

  private getPhotosPage(page: number): Promise<FlickrResponse> {
    const params = {
      method: 'flickr.people.getPublicPhotos',
      api_key: this.apiKey,
      user_id: this.userId,
      extras: 'url_h, url_l, url_c',
      format: 'json',
      nojsoncallback: 1,
      page,
    };

    return ofetch<FlickrResponse>(this.FILTER_REST_URL, { params });
  }
}
