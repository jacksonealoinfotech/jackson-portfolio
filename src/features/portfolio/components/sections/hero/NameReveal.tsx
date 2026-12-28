import { motion, stagger } from 'motion/react';
import type { CSSProperties } from 'react';

import { EASE_OUT } from '@/features/portfolio/lib/motion';

const GRADIENT = 'linear-gradient(100deg, #f5f5f7 0%, #c4b5fd 55%, #7dd3fc 100%)';

/**
 * Giant name, revealed letter by letter. The last name is set in serif
 * italic with a gradient — each letter gets its own slice of the gradient
 * because background-clip:text is unreliable across transformed children.
 */
export function NameReveal({ first, last }: { first: string; last: string }) {
  const lastChars = Array.from(last);

  const letter = (ch: string, i: number, style?: CSSProperties) => (
    <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
      <motion.span
        className="inline-block pr-[0.02em]"
        style={style}
        variants={{
          hidden: { y: '105%' },
          show: { y: '0%', transition: { duration: 1.1, ease: EASE_OUT } },
        }}
      >
        {ch === ' ' ? ' ' : ch}
      </motion.span>
    </span>
  );

  const sliceStyle = (i: number): CSSProperties => ({
    backgroundImage: GRADIENT,
    backgroundSize: `${lastChars.length * 100}% 100%`,
    backgroundPosition: `${lastChars.length > 1 ? (i / (lastChars.length - 1)) * 100 : 0}% 0`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
  });

  const dot = (
    <motion.span
      className="ml-[0.06em] inline-block size-[0.12em] rounded-full bg-sky"
      variants={{
        hidden: { scale: 0 },
        show: { scale: 1, transition: { delay: 0.6, type: 'spring' } },
      }}
    />
  );

  return (
    <motion.span
      aria-hidden
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { delayChildren: stagger(0.045, { startDelay: 0.25 }) } },
      }}
      className="block"
    >
      <span className="block">
        {Array.from(first).map((c, i) => letter(c, i))}
        {!last && dot}
      </span>
      {last && (
        <span className="block pl-[0.04em] font-serif font-normal tracking-[-0.02em] italic">
          {lastChars.map((c, i) => letter(c, i, sliceStyle(i)))}
          {dot}
        </span>
      )}
    </motion.span>
  );
}
