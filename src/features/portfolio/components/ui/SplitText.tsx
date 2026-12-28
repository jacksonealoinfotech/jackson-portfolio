import { motion, stagger as staggerBy } from 'motion/react';
import { Fragment } from 'react';

import { EASE_OUT, viewportOnce } from '@/features/portfolio/lib/motion';
import { cn } from '@/features/portfolio/lib/utils';

interface Props {
  /** Wrap words in *asterisks* to render them in the editorial serif italic. Use "\n" for a line break. */
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate on mount instead of when scrolled into view */
  immediate?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  emphasisClassName?: string;
  id?: string;
}

/**
 * Word-by-word masked reveal. Screen readers get the plain sentence via
 * aria-label; the animated spans are aria-hidden.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  immediate = false,
  as = 'h2',
  emphasisClassName = 'font-serif italic font-normal tracking-normal',
  id,
}: Props) {
  const Tag = motion[as] as typeof motion.h2;
  const plain = text.replace(/\*/g, '').replace(/\n/g, ' ');
  const lines = text.split('\n');

  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: viewportOnce };

  return (
    <Tag
      id={id}
      aria-label={plain}
      className={className}
      initial="hidden"
      {...trigger}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: staggerBy(stagger, { startDelay: delay }) } },
      }}
    >
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line
            .split(' ')
            .filter(Boolean)
            .map((word, wi) => {
              const em = word.startsWith('*') || word.endsWith('*');
              const clean = word.replace(/\*/g, '');
              const key = `${li}-${wi}`;
              return (
                <Fragment key={key}>
                  <span
                    aria-hidden="true"
                    className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]"
                  >
                    <motion.span
                      className={cn('inline-block will-change-transform', em && emphasisClassName)}
                      variants={{
                        hidden: { y: '110%', rotate: 4 },
                        show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
                      }}
                    >
                      {clean}
                    </motion.span>
                  </span>{' '}
                </Fragment>
              );
            })}
        </Fragment>
      ))}
    </Tag>
  );
}
