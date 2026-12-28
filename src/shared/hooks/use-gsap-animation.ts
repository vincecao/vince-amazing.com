'use client';

import { useLayoutEffect } from 'react';

import gsap from 'gsap';

/**
 * Runs a GSAP animation once on mount inside a `gsap.context`, reverting it
 * on unmount.
 *
 * `useLayoutEffect` is required here: GSAP mutates the DOM outside React's
 * control (a genuine external system), and the animation must be wired before
 * paint so entrance transitions don't flash the final state. The effect is
 * intentionally mount-only — `build` captures initial values, which is the
 * desired behavior for one-shot entrance animations.
 */
export default function useGsapAnimation(build: (gsapInstance: typeof gsap) => void): void {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => build(gsap));
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only one-shot animation
  }, []);
}
