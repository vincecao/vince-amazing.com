'use client';

import React, { memo } from 'react';
import type { ReactElement } from 'react';

import { useBackgroundActions } from '@/shared/helpers/background-store';
import useGsapAnimation from '@/shared/hooks/use-gsap-animation';

function NameElement({ avatar }: { avatar: ReactElement }): ReactElement {
  const { setRandomBackground, setBackground } = useBackgroundActions();

  useGsapAnimation((gsap) => {
    gsap.set('#name', {
      clipPath: 'circle(150% at 10% 50%)',
    });
    gsap
      .timeline({ defaults: { ease: 'power2' } })
      .from('#profile', {
        y: 35,
        duration: 0.4,
        autoAlpha: 0,
      })
      .from('#name', {
        clipPath: 'circle(0% at 10% 50%)',
        duration: 1.5,
      });
  });

  return (
    <div
      onMouseEnter={setRandomBackground}
      onMouseLeave={() => setBackground(null)}
      id="profile"
      className="space-x-5 flex items-center self-center cursor-pointer"
      onClick={() => window.open('https://github.com/vincecao', '_blank')}
    >
      {avatar}
      <span id="name" className="text-xl md:text-3xl font-english">
        Lineng <b>Cao</b>
      </span>
    </div>
  );
}

export default memo(NameElement);
