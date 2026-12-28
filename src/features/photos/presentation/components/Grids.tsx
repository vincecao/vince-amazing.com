'use client';

import { memo, useState } from 'react';

import Button from '@/shared/components/ui/Button';
import shuffle from '@/shared/helpers/shuffle';

import { type Photo } from '../../domain/entities/Photo';
import Grid from './Grid';

const GRID_SIZE = 16;

function Grids({ photos }: { photos: Photo[] }) {
  // Initial order comes pre-shuffled from the server — shuffling here in the
  // initializer would produce a different order during SSR vs hydration and
  // mismatch the tree. State exists only for the Shuffle button.
  const [shuffledPhotos, setShuffledPhotos] = useState(photos);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mx-auto md:mt-12">
        {shuffledPhotos.slice(0, GRID_SIZE).map(({ id, c }) => (
          <Grid key={id} id={id} spec={c} />
        ))}
      </div>
      <Button
        className="font-['Mansalva'] my-6 link-text mix-blend-difference text-white text-invert mx-auto"
        text="Shuffle"
        onClick={() => setShuffledPhotos(shuffle(photos))}
      />
    </>
  );
}

export default memo(Grids);
