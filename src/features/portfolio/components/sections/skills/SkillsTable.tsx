import { motion } from 'motion/react';
import { type CSSProperties, useState } from 'react';

import { skillCategories } from '@/features/portfolio/data/skills';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn, pad } from '@/features/portfolio/lib/utils';
import type { SkillCategoryId } from '@/features/portfolio/types';

const CATEGORY_STYLE: Record<SkillCategoryId, { code: string; color: string }> = {
  mobile: { code: 'MOB', color: '#38BDF8' },
  frontend: { code: 'FE', color: '#8B5CF6' },
  backend: { code: 'BE', color: '#34D399' },
  tools: { code: 'TL', color: '#F59E0B' },
};

export function SkillsTable() {
  const [selected, setSelected] = useState<SkillCategoryId | null>(null);
  const tiles = skillCategories.flatMap((c) => c.skills.map((s) => ({ ...s, category: c.id })));

  return (
    <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-10">
      {/* legend / filter */}
      <fieldset
        aria-label="Filter skills by category"
        className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:content-start"
      >
        {skillCategories.map((c, i) => {
          const st = CATEGORY_STYLE[c.id];
          const active = selected === c.id;
          return (
            <motion.button
              key={c.id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setSelected(active ? null : c.id);
              }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.7, ease: EASE_OUT }}
              className={cn(
                'group relative overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-300',
                active
                  ? 'border-line-strong bg-ink-800'
                  : 'border-line bg-ink-900/40 hover:bg-ink-900',
              )}
              style={{ '--c': st.color } as CSSProperties}
              data-cursor="hover"
            >
              <span
                aria-hidden
                className={cn(
                  'absolute inset-y-0 left-0 w-[3px] origin-top bg-[var(--c)] transition-transform duration-500',
                  active ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-50',
                )}
              />
              <span className="flex items-center justify-between">
                <span className="label-mono text-[10px]" style={{ color: st.color }}>
                  {st.code} · {pad(c.skills.length)}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    'size-2 rounded-full border transition-colors',
                    active ? 'border-transparent bg-[var(--c)]' : 'border-line-strong',
                  )}
                />
              </span>
              <span className="mt-3 block text-lg font-medium tracking-tight">{c.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{c.description}</span>
            </motion.button>
          );
        })}
        <p className="label-mono px-1 pt-1 text-[10px] text-subtle" aria-live="polite">
          {selected
            ? `Showing ${skillCategories.find((c) => c.id === selected)?.title}`
            : 'Select a group to highlight it'}
        </p>
      </fieldset>

      {/* periodic grid */}
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6 xl:grid-cols-6 2xl:grid-cols-8">
        {tiles.map((t, i) => {
          const st = CATEGORY_STYLE[t.category];
          const dim = selected !== null && selected !== t.category;
          return (
            <motion.li
              key={t.name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                delay: (i % 8) * 0.04 + Math.floor(i / 8) * 0.06,
                duration: 0.6,
                ease: EASE_OUT,
              }}
              className="min-w-0"
            >
              <div
                className={cn(
                  'group relative flex aspect-square flex-col justify-between overflow-hidden rounded-xl border bg-ink-900/60 p-2.5 transition-[opacity,transform,border-color,background-color] duration-500 sm:p-3',
                  dim ? 'scale-[0.97] opacity-25' : 'opacity-100',
                  selected === t.category
                    ? 'border-[color-mix(in_srgb,var(--c)_45%,transparent)] bg-ink-800'
                    : 'border-line',
                  'hover:-translate-y-1 hover:border-line-strong hover:bg-ink-800',
                )}
                style={{ '--c': st.color, '--t': t.color } as CSSProperties}
              >
                {/* glow */}
                <span
                  aria-hidden
                  className="absolute -top-1/2 -right-1/2 size-full rounded-full bg-[var(--t)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                />
                <span className="relative flex items-start justify-between font-mono text-[9px] text-subtle sm:text-[10px]">
                  <span>{pad(i + 1)}</span>
                  <span style={{ color: st.color }}>{st.code}</span>
                </span>
                <span
                  className="relative text-[clamp(1.4rem,3.4vw,2.1rem)] leading-none font-semibold tracking-[-0.04em] transition-transform duration-500 group-hover:scale-110"
                  aria-hidden
                >
                  {t.symbol}
                  <span
                    className="ml-0.5 inline-block size-1 rounded-full align-top"
                    style={{ background: t.color }}
                  />
                </span>
                <span
                  className="relative truncate text-[10px] leading-tight text-muted sm:text-[11px]"
                  title={t.name}
                >
                  {t.name}
                  {t.note && <span className="text-subtle"> · {t.note}</span>}
                </span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
