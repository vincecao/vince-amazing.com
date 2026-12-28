'use client';

import { useLayoutEffect, useSyncExternalStore } from 'react';
import { createWithEqualityFn as create } from 'zustand/traditional';
import { shallow } from 'zustand/shallow';

export type Appearance = 'light' | 'dark';
interface AppearanceStore {
  appearance: Appearance;
  toggleAppearance: () => void;
  resetAppearance: () => void;
}

const STORAGE_KEY = '@@appearance@@';

function prefersDarkScheme(): boolean {
  return typeof window !== 'undefined' && (window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
}

/**
 * Initial appearance, resolved once when the store is created: the persisted
 * preference wins, falling back to the OS color scheme. On the server there
 * is neither, so it is always 'light' — consumers gate rendering on the
 * mounted flag below to avoid hydration mismatches.
 */
function resolveInitialAppearance(): Appearance {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') return stored;
  return prefersDarkScheme() ? 'dark' : 'light';
}

function persistAppearance(appearance: Appearance): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, appearance);
  }
}

const useAppearanceStore = create<AppearanceStore>((set) => ({
  appearance: resolveInitialAppearance(),
  toggleAppearance: () =>
    set(({ appearance: previous }: AppearanceStore) => {
      const appearance = previous === 'dark' ? 'light' : 'dark';
      persistAppearance(appearance);
      return { appearance };
    }),
  resetAppearance: () =>
    set(() => {
      const appearance = prefersDarkScheme() ? 'dark' : 'light';
      persistAppearance(appearance);
      return { appearance };
    }),
}));

// SSR/first-render fallback: never interactive, never persisted.
const ssrFallback: AppearanceStore = {
  appearance: 'light',
  toggleAppearance: () => {},
  resetAppearance: () => {},
};

/**
 * A Hook allows you to read os appearance and update website class preference.
 *
 * This hook uses [Window.matchMedia() API](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia) to detect
 * and modify user appearance preference setting for the project.
 *
 * A `light` and `dark` class will be added into the document html tag
 * once user appearance preference changes. A localstorage `@@appearance@@` key will be stored for user appearance preference, which overrides the appearance for next time this user visit.
 * @returns \{
 *  appearance: 'light' | 'dark';
 *  toggleAppearance: () => void;
 *  resetAppearance: () => void;
  \}
 */
export default function useAppearance() {
  // Hydration guard: false during SSR and the first client render, true after.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [appearance, toggleAppearance, resetAppearance] = useAppearanceStore(
    (s: AppearanceStore) => [s.appearance, s.toggleAppearance, s.resetAppearance],
    shallow
  );

  /**
   * Syncs the `dark` class on `<html>` with the store. `useLayoutEffect` is
   * required: the class lives on an element React does not own, and it must
   * be applied before paint to avoid a theme flash.
   */
  useLayoutEffect(() => {
    if (appearance === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [appearance]);

  if (!mounted) {
    return ssrFallback;
  }

  return { appearance, toggleAppearance, resetAppearance };
}
