import { Briefcase, Flag, GraduationCap, Sprout } from 'lucide-react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';

import { experience } from '@/features/portfolio/data/experience';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn } from '@/features/portfolio/lib/utils';
import type { TimelineEntry, TimelineKind } from '@/features/portfolio/types';

const KIND: Record<TimelineKind, { label: string; icon: typeof Briefcase; color: string }> = {
  work: { label: 'Experience', icon: Briefcase, color: '#8B5CF6' },
  internship: { label: 'Internship', icon: Sprout, color: '#38BDF8' },
  milestone: { label: 'Milestone', icon: Flag, color: '#34D399' },
  education: { label: 'Education', icon: GraduationCap, color: '#F59E0B' },
};

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative">
      {/* rail */}
      <span
        aria-hidden
        className="absolute top-2 bottom-2 left-[15px] w-px bg-line sm:left-[19px]"
      />
      <motion.span
        aria-hidden
        style={{ scaleY: progress }}
        className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-gradient-to-b from-violet via-sky to-emerald-400 sm:left-[19px]"
      />
      {experience.map((entry, i) => (
        <TimelineItem key={`${entry.position}-${i}`} entry={entry} />
      ))}
    </ol>
  );
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { margin: '0px 0px -40% 0px' });
  const kind = KIND[entry.kind];
  const Icon = kind.icon;

  return (
    <li ref={ref} className="relative pb-14 pl-12 last:pb-0 sm:pl-16">
      {/* node */}
      <span
        aria-hidden
        className={cn(
          'absolute top-0 left-0 grid size-8 place-items-center rounded-full border bg-ink-950 transition-all duration-700 sm:size-10',
          reached ? 'border-transparent' : 'border-line-strong',
        )}
        style={
          reached
            ? { boxShadow: `0 0 0 1px ${kind.color}, 0 0 24px -2px ${kind.color}` }
            : undefined
        }
      >
        <Icon
          className="size-3.5 transition-colors duration-700 sm:size-4"
          style={{ color: reached ? kind.color : 'var(--color-subtle)' }}
          strokeWidth={1.75}
        />
      </span>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="group rounded-2xl border border-line bg-ink-900/40 p-6 transition-colors duration-500 hover:border-line-strong hover:bg-ink-900/80 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="label-mono text-[10px]" style={{ color: kind.color }}>
            {kind.label}
          </span>
          <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
            {entry.duration}
          </span>
          {entry.location && <span className="text-xs text-subtle">{entry.location}</span>}
        </div>

        <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] sm:text-[1.7rem]">
          {entry.position}
        </h3>
        <p className="mt-1 font-serif text-xl text-fg/70 italic">{entry.organization}</p>
        <p className="mt-4 leading-relaxed text-pretty text-muted">{entry.summary}</p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h4 className="label-mono text-[10px] text-subtle">Responsibilities</h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg/80">
              {entry.responsibilities.map((r) => (
                <li key={r} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-fg/40" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          {entry.contributions && entry.contributions.length > 0 && (
            <div>
              <h4 className="label-mono text-[10px] text-subtle">Key contributions</h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-fg/80">
                {entry.contributions.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[0.45rem] size-1.5 shrink-0 rotate-45"
                      style={{ background: kind.color }}
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
          {entry.tech.map((t) => (
            <li
              key={t}
              className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}
