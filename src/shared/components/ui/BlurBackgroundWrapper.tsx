'use client';

import { memo, useEffect } from 'react';

import { useBackground } from '@/shared/helpers/background-store';
import BACKDROP_IMAGE_IDS from '@/shared/consts/backdrop-image-ids.json';
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

const backdropUrl = (id: string) => `https://live.staticflickr.com/${id}.jpg`;

const BlurBackground = memo(({ fast }: { fast?: boolean }) => {
  const background = useBackground();

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/*
       * No mode="wait": the outgoing image exits *while* the new one enters,
       * so crossfades overlap instead of serializing through a blank gap.
       * Asymmetric timing — fast in, slower out — keeps hover feedback snappy
       * while the trailing fade stays smooth.
       */}
      <AnimatePresence>
        {background && (
          <motion.div
            key={background}
            className="absolute -inset-10 bg-no-repeat bg-cover blur-[80px] bg-center"
            style={{ backgroundImage: `url(${background})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8, transition: { duration: fast ? 0.15 : 0.35, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: fast ? 0.2 : 0.5, ease: 'easeIn' } }}
          />
        )}
      </AnimatePresence>
    </div>
  );
});

function BlurBackgroundWrapper() {
  const pathname = usePathname();
  const enabled = ['/', '/photos'].includes(pathname);

  /**
   * Warms the browser cache with the homepage backdrop images so the first
   * hover crossfades instantly instead of stalling on a fresh download.
   * `useEffect` is required: cache warming is a side effect belonging after
   * mount (never during SSR), and idle-time execution keeps it off the
   * critical rendering path.
   */
  useEffect(() => {
    if (pathname !== '/') return;
    const warm = () => BACKDROP_IMAGE_IDS.forEach((id) => {
      const img = new Image();
      img.src = backdropUrl(id);
    });
    // Safari lacks requestIdleCallback — fall back to a deferred timeout.
    const { requestIdleCallback: ric, cancelIdleCallback: cic } = window as Partial<Window>;
    if (ric && cic) {
      const id = ric(warm);
      return () => cic(id);
    }
    const id = window.setTimeout(warm, 2000);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return enabled ? <BlurBackground fast={pathname === '/photos'} /> : null;
}

export default memo(BlurBackgroundWrapper);
