import Lenis from 'lenis';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';

interface ScrollApi {
  /** Smooth-scroll to a section id (without '#') or a pixel offset */
  scrollTo: (target: string | number) => void;
  /** Pause / resume smooth scrolling (e.g. while a modal is open) */
  setLocked: (locked: boolean) => void;
}

const ScrollContext = createContext<ScrollApi>({
  scrollTo: () => {},
  setLocked: () => {},
});

export const useSmoothScroll = () => useContext(ScrollContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Touch devices already have great native momentum — only smooth wheel input.
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.11,
      anchors: { offset: -72 },
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: string | number) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = lenisRef.current;
    if (typeof target === 'string') {
      const el = document.getElementById(target);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: target === 'home' ? -200 : -72, immediate: reduce });
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      // keep URL in sync without a jump
      history.replaceState(history.state, '', target === 'home' ? location.pathname : `#${target}`);
      return;
    }
    if (lenis) lenis.scrollTo(target, { immediate: reduce });
    else window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  }, []);

  const api = useMemo(() => ({ scrollTo, setLocked }), [scrollTo, setLocked]);

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
