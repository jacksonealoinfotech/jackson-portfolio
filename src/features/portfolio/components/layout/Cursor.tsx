import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

import { useFinePointer, usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';

/**
 * Desktop-only custom cursor: a precise dot plus a lagging ring that
 * grows over interactive elements ([data-cursor], links, buttons).
 * Disabled for touch devices and reduced-motion users.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [state, setState] = useState<'default' | 'hover' | 'text' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const hit = t?.closest<HTMLElement>(
        "[data-cursor], a, button, [role='button'], input, textarea, select, label",
      );
      if (!hit) {
        setState('default');
        return;
      }
      const kind = hit.dataset.cursor;
      if (kind === 'view') setState('view');
      else if (hit.matches('input, textarea')) setState('text');
      else setState('hover');
    };
    const leave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = state === 'view' ? 84 : state === 'hover' ? 46 : state === 'text' ? 4 : 30;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[200]"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={`absolute top-0 left-0 grid place-items-center rounded-full border ${state === 'view' ? '' : 'mix-blend-difference'}`}
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: state === 'text' ? 28 : size,
          backgroundColor: state === 'view' ? 'rgba(245,245,247,1)' : 'rgba(245,245,247,0)',
          borderColor: state === 'text' ? 'rgba(245,245,247,1)' : 'rgba(245,245,247,0.55)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {state === 'view' && (
          <span className="label-mono text-[10px] font-semibold tracking-[0.12em] text-ink-950">
            View
          </span>
        )}
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-1.5 rounded-full bg-fg mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: state === 'default' ? 1 : 0 }}
      />
    </div>
  );
}
