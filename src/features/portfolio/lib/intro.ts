import { create } from 'zustand';

const SEEN_KEY = 'portfolio:intro-seen';

function introAlreadyDone(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

interface IntroState {
  /** True once the preloader has lifted (or was skipped). Hero entrance waits for this. */
  done: boolean;
  finish: () => void;
}

/** The preloader plays once per browser session; reduced-motion users skip it. */
export const useIntro = create<IntroState>((set) => ({
  done: introAlreadyDone(),
  finish: () => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: just skip persisting */
    }
    set({ done: true });
  },
}));
