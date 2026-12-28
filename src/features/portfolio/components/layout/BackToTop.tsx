import { ArrowUp } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';

import { useSmoothScroll } from './SmoothScroll';

/** Circular back-to-top button whose ring fills with page progress. */
export function BackToTop() {
  const { scrollTo } = useSmoothScroll();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <button
      type="button"
      onClick={() => {
        scrollTo(0);
      }}
      className="group relative grid size-24 place-items-center rounded-full text-muted transition-colors hover:text-fg"
      aria-label="Back to top"
      data-cursor="hover"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="url(#btt)"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: progress }}
        />
        <defs>
          <linearGradient id="btt" x1="0" x2="1">
            <stop offset="0" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>
      <span className="flex flex-col items-center gap-1">
        <ArrowUp
          className="size-5 transition-transform duration-500 group-hover:-translate-y-1"
          strokeWidth={1.5}
        />
        <span className="label-mono text-[10px]">Top</span>
      </span>
    </button>
  );
}
