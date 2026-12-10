import { motion, useScroll, useSpring } from 'motion/react';

/** Thin gradient bar along the top edge that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-violet via-violet-soft to-sky shadow-[0_0_12px_rgba(139,92,246,0.7)]"
      style={{ scaleX }}
    />
  );
}
