import BACKDROP_IMAGE_IDS from '../consts/backdrop-image-ids.json';

export const backdropUrl = (id: string): string => `https://live.staticflickr.com/${id}.jpg`;

/** Full backdrop URLs, resolved once — single source for preload and random pick. */
export const BACKDROP_URLS: string[] = BACKDROP_IMAGE_IDS.map(backdropUrl);
