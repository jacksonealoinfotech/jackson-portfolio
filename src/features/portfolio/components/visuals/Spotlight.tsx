import { useEffect, useRef } from 'react';

import { useFinePointer } from '@/features/portfolio/hooks/useMediaQuery';
import { cn } from '@/features/portfolio/lib/utils';

/**
 * A grid that lights up under the pointer. Uses CSS variables written in
 * a rAF — no React re-renders while the mouse moves.
 */
export function Spotlight({
  className,
  color = '139,92,246',
}: {
  className?: string;
  color?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent || !fine) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = parent.getBoundingClientRect();
        el.style.setProperty('--x', `${e.clientX - r.left}px`);
        el.style.setProperty('--y', `${e.clientY - r.top}px`);
        el.style.setProperty('--o', '1');
      });
    };
    const onLeave = () => {
      el.style.setProperty('--o', '0');
    };
    parent.addEventListener('pointermove', onMove);
    parent.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
    };
  }, [fine]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 transition-opacity duration-700',
        className,
      )}
      style={{ opacity: 'var(--o, 0)' }}
    >
      {/* brighter grid revealed only inside the spotlight */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.11) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(260px circle at var(--x) var(--y), #000, transparent 70%)',
          WebkitMaskImage:
            'radial-gradient(260px circle at var(--x) var(--y), #000, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(520px circle at var(--x) var(--y), rgba(${color},0.10), transparent 60%)`,
        }}
      />
    </div>
  );
}
