'use client';

import React, { memo } from 'react';

import { useBackgroundActions } from '@/shared/helpers/background-store';
import { Castable } from '..';
import useGsapAnimation from '@/shared/hooks/use-gsap-animation';
import classNames from 'classnames';
import { usePathname } from 'next/navigation';

import Link from './Link';

function Navigation() {
  const { setRandomBackground, setBackground } = useBackgroundActions();
  const pathname = usePathname();

  useGsapAnimation((gsap) => {
    gsap
      .timeline({ defaults: { ease: 'power2' } })
      .from(['#side-nav span', '#side-nav a'], {
        x: '10px',
        autoAlpha: 0,
        stagger: 0.02,
        delay: 0.5,
      })
      .from('#theme-mode-btn-span', {
        x: '10px',
        autoAlpha: 0,
        duration: 0.5,
      })
      .from('#source-code-span', {
        x: '-10px',
        autoAlpha: 0,
        duration: 0.5,
      });
  });

  return (
    <span
      id="side-nav"
      className={classNames(
        'fixed top-4 right-4 md:top-8 md:right-8 md:text-2xl z-50 p-1 -m-1 h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] flex flex-col items-end',
        { 'mix-blend-difference text-white text-invert': pathname.startsWith('/photos') }
      )}
      onMouseEnter={pathname === '/' ? setRandomBackground : () => {}}
      onMouseLeave={() => setBackground(null)}
    >
      <Link href="/" className="font-chinese cursor-pointer text-lg md:text-3xl inline-block [writing-mode:vertical-rl]">
        <b>曹</b> 立能
      </Link>
      <span className="mt-2 md:mt-3 [@media(max-height:600px)]:mt-0 flex-1 min-h-0 [writing-mode:vertical-rl] leading-relaxed [&_a]:whitespace-nowrap [&_a+a]:mt-3 md:[&_a+a]:mt-5 [@media(max-height:600px)]:[&_a+a]:mt-1">
      {['/photos', '/blog'].map((link) => (
        <Link key={link} href={link}>
          {link}
        </Link>
      ))}
      <Link
        href="/resume/Resume_02_23_2025_2.pdf"
        download="Resume_02_23_2025_2.pdf"
        target="_blank"
        title="Resume"
        rel="noopener noreferrer"
      >
        /resume
      </Link>
      <Link href="//instagram.com/__viiiince/" target="_blank" title="Instagram">
        /insta
      </Link>
      <Link href="//github.com/vincecao" target="_blank" title="GitHub">
        /github
      </Link>
      <Link href="//castable.vince-amazing.com/" target="_blank" title="Castable">
        /<span className="font-english inline-flex items-center gap-1"><span aria-hidden="true"><Castable height={18} /></span>Castable</span>
      </Link>
      </span>
    </span>
  );
}

export default memo(Navigation);
