import { type ReactElement } from 'react';

import { Grids, getPhotos } from '@/features/photos';

export default async function PhotosPage(): Promise<ReactElement> {
  const photos = await getPhotos();

  return (
    <div className="flex flex-col w-full items-center justify-center min-h-screen">
      <Grids photos={photos} />
    </div>
  );
}
