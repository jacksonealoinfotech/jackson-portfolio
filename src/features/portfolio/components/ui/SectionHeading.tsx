import { cn } from '@/features/portfolio/lib/utils';

import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';
import { SplitText } from './SplitText';

interface Props {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'split';
  tone?: 'dark' | 'light';
  className?: string;
  id?: string;
}

/**
 * Editorial section header: numbered eyebrow, big split-reveal title
 * and an optional description (placed to the right in "split" mode).
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'split',
  tone = 'dark',
  className,
  id,
}: Props) {
  const light = tone === 'light';
  return (
    <header
      className={cn(
        'grid gap-8',
        align === 'split' &&
          description &&
          'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16',
        className,
      )}
    >
      <div>
        <Reveal
          y={12}
          className={cn(
            'label-mono mb-6 flex items-center gap-3',
            light ? 'text-paper-muted' : 'text-muted',
          )}
        >
          <span className={light ? 'text-violet' : 'text-violet-soft'}>{index}</span>
          <span className={cn('h-px w-10', light ? 'bg-paper-ink/20' : 'bg-line-strong')} />
          <ScrambleText text={eyebrow} />
        </Reveal>
        <SplitText
          text={title}
          id={id}
          className={cn(
            'text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-balance',
            light ? 'text-paper-ink' : 'text-fg',
          )}
        />
      </div>
      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              'max-w-md text-base leading-relaxed text-pretty md:text-lg',
              light ? 'text-paper-muted' : 'text-muted',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </header>
  );
}
