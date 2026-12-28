import { useSyncExternalStore } from 'react';

/** SSR-safe media query hook (returns `false` on the server). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => {
        mql.removeEventListener('change', onChange);
      };
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True on devices with a precise pointer that can hover (desktop). */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

/**
 * Hydration-safe reduced-motion flag. (motion's `useReducedMotion` reads the
 * media query during the first client render, which can mismatch SSR.)
 */
export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
