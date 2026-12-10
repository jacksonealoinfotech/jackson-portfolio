import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { siteConfig } from '@/features/portfolio/config/site';
import { useIntro } from '@/features/portfolio/lib/intro';
import { EASE_IN_OUT, EASE_OUT } from '@/features/portfolio/lib/motion';

const DURATION = 1700; // ms for the 0 → 100 count
const STACK = ['Flutter', 'React', 'Next.js', 'FastAPI'];

/**
 * First-visit intro: a counter runs to 100 while the name assembles,
 * then two curtains part to reveal the hero. Plays once per session.
 */
export function Preloader() {
  const done = useIntro((s) => s.done);
  const finish = useIntro((s) => s.finish);
  const [visible, setVisible] = useState(!done);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out-quart so the count races, then settles
      const eased = 1 - Math.pow(1 - t, 4);
      setCount(Math.round(eased * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
      else
        window.setTimeout(() => {
          setVisible(false);
          finish();
          root.style.overflow = '';
        }, 250);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      root.style.overflow = '';
    };
  }, [visible, finish]);

  const stackIndex = Math.min(STACK.length - 1, Math.floor((count / 100) * STACK.length));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col"
          aria-hidden
          exit={{ transition: { duration: 1.1 } }}
        >
          {/* two curtains that part on exit */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ink-950"
            exit={{ y: '-100%', transition: { duration: 1, ease: EASE_IN_OUT } }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink-950"
            exit={{ y: '100%', transition: { duration: 1, ease: EASE_IN_OUT } }}
          />

          <motion.div
            className="relative z-10 flex h-full flex-col justify-between p-[clamp(1.25rem,4vw,3rem)]"
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              <span>{siteConfig.role}</span>
              <span>Portfolio · {new Date().getFullYear()}</span>
            </div>

            <div className="flex flex-col items-center">
              <p className="overflow-hidden text-[clamp(3rem,12vw,9rem)] leading-none font-semibold tracking-[-0.06em]">
                {Array.from(siteConfig.firstName).map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.9, ease: EASE_OUT }}
                  >
                    {ch}
                  </motion.span>
                ))}
                <motion.span
                  className="ml-[0.04em] inline-block size-[0.14em] rounded-full bg-sky"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring', stiffness: 300, damping: 14 }}
                />
              </p>
              <div className="mt-5 h-5 overflow-hidden font-mono text-xs tracking-[0.25em] text-violet-soft uppercase">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={STACK[stackIndex]}
                    className="block"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                  >
                    {STACK[stackIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between">
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  Loading experience
                </span>
                <span
                  className="font-mono text-[clamp(2.5rem,8vw,6rem)] leading-none font-medium tabular-nums tracking-tight"
                >
                  {String(count).padStart(3, '0')}
                </span>
              </div>
              <div className="mt-4 h-px w-full bg-line">
                <div
                  className="h-full origin-left bg-gradient-to-r from-violet via-violet-soft to-sky"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
