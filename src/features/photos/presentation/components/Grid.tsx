import { memo } from 'react';

import { useBackgroundActions } from '@/shared/helpers/background-store';
import Image from 'next/image';

import { type PhotoSpec } from '../../domain/entities/Photo';

const Grid = ({ id, spec }: { id: string; spec: PhotoSpec }) => {
  const { setBackground } = useBackgroundActions();

  return (
    <a
      className="md:hover:z-10 z-0"
      href={`//www.flickr.com/photos/saablancias/${id}/in/dateposted-public/`}
      target="_blank"
    >
      <Image
        onMouseEnter={() => setBackground(spec.url)}
        onMouseLeave={() => setBackground(null)}
        src={spec.url}
        alt="Flickr photo"
        width={spec.width}
        height={spec.height}
        sizes="(max-width: 768px) 50vw, 192px"
        className="w-auto h-[50vw] md:w-48 md:h-48 object-cover transition ease-in-out duration-75 brightness-75 saturate-50 hover:brightness-100 hover:saturate-100 md:hover:scale-125"
      />
    </a>
  );
};

export default memo(Grid);
