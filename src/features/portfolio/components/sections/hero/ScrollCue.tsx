import { motion } from 'motion/react';

import { useSmoothScroll } from '@/features/portfolio/components/layout/SmoothScroll';

export function ScrollCue() {
  const { scrollTo } = useSmoothScroll();
  return (
    <button
      type="button"
      onClick={() => {
        scrollTo('about');
      }}
      className="group flex shrink-0 items-center gap-3 border-r border-line px-5 text-muted transition-colors hover:text-fg sm:px-8"
      aria-label="Scroll to the About section"
      data-cursor="hover"
    >
      <span className="relative h-9 w-5 rounded-full border border-line-strong">
        <motion.span
          className="absolute top-1.5 left-1/2 h-2 w-[3px] -translate-x-1/2 rounded-full bg-fg"
          animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      <span className="label-mono hidden sm:inline">Scroll</span>
    </button>
  );
}
