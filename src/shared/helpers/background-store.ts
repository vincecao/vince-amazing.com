'use client';

import { create } from 'zustand';
import { BACKDROP_URLS } from './backdrop-url';

type BackgroundState = {
  background: string | null;
  availableUrls: string[];
  actions: {
    setRandomBackground: () => void;
    setBackground: (url: string | null) => void;
  };
};

const useBackgroundStore = create<BackgroundState>((set, get) => ({
  background: null,
  /** @todo: fetch from updated API */
  availableUrls: BACKDROP_URLS,
  actions: {
    setRandomBackground: () => {
      const { availableUrls } = get();
      if (availableUrls.length === 0) return;

      const bgUrl = availableUrls[Math.floor(Math.random() * availableUrls.length)];
      set({ background: bgUrl });
    },
    setBackground: (url: string | null) => set({ background: url }),
  },
}));

// Export hooks
export const useBackground = () => useBackgroundStore((state) => state.background);
export const useBackgroundActions = () => useBackgroundStore((state) => state.actions);
