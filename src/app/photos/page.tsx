import { type ReactElement } from 'react';

import type { Metadata } from 'next';

import { Grids, getPhotos } from '@/features/photos';
import shuffle from '@/shared/helpers/shuffle';

export const metadata: Metadata = {
  title: 'Photos',
  description: 'Photography by Lineng Cao.',
  alternates: { canonical: '/photos' },
};

// Rendered per request so the Redis TTL cache actually serves traffic —
// a static prerender would bake photos in at build time and never touch
// the cache layer (and would require Flickr credentials at build time).
export const dynamic = 'force-dynamic';

export default async function PhotosPage(): Promise<ReactElement> {
  const photos = await getPhotos();

  return (
    <div className="flex flex-col w-full items-center justify-center min-h-screen">
      <Grids photos={shuffle(photos)} />
    </div>
  );
}
