import { motion } from 'motion/react';

import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';
import { Spotlight } from '@/features/portfolio/components/visuals/Spotlight';
import { TechSphere } from '@/features/portfolio/components/visuals/TechSphere';
import { projects } from '@/features/portfolio/data/projects';
import { allSkills } from '@/features/portfolio/data/skills';
import { EASE_OUT } from '@/features/portfolio/lib/motion';

import { SkillsTable } from './SkillsTable';

/** The stack behind each kind of shipped work — derived from the project data. */
const stacks = (
  [
    { id: 'mobile', title: 'Mobile apps', note: 'live on Google Play', color: '#38BDF8' },
    { id: 'web', title: 'Web', note: 'live client sites', color: '#8B5CF6' },
  ] as const
)
  .map((g) => {
    const list = projects.filter((p) => p.category === g.id);
    const tech = [...new Set(list.flatMap((p) => p.tech))];
    return { ...g, count: list.length, names: list.map((p) => p.title.split(' — ')[0]), tech };
  })
  .filter((g) => g.count > 0);

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-pad relative isolate overflow-hidden bg-ink-900/40"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
        <div className="bg-grid absolute inset-0 opacity-40 mask-fade-y" />
        <div className="absolute top-1/3 right-[-10%] h-96 w-96 rounded-full bg-violet/10 blur-[120px]" />
      </div>
      <Spotlight className="-z-10" color="56,189,248" />

      <div className="container-page">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Skills"
          title="My Technical *Arsenal*"
          description={`${allSkills.length} technologies I use to ship products. Spin the globe, then pick a group below to see where each tool fits.`}
        />

        <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal y={20}>
            <TechSphere
              items={allSkills.map((s) => ({ name: s.name, color: s.color }))}
              className="mx-auto aspect-square w-full max-w-[34rem] cursor-grab active:cursor-grabbing"
            />
            <p className="label-mono mt-2 text-center text-[10px] text-subtle">
              Move your cursor to steer · drag on touch
            </p>
          </Reveal>

          <Reveal delay={0.1} className="glass rounded-3xl p-6 sm:p-8">
            <p className="label-mono text-[11px] text-violet-soft">In production</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
              The stack behind my shipped work
            </h3>
            <div className="mt-7 space-y-7">
              {stacks.map((g, gi) => (
                <div key={g.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="flex items-center gap-2 font-medium">
                      <span className="size-2 rounded-full" style={{ background: g.color }} />
                      {g.title}
                    </p>
                    <p className="font-mono text-xs text-muted">
                      {g.count} {g.note}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-subtle">{g.names.join(' · ')}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {g.tech.map((t, i) => (
                      <motion.li
                        key={t}
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{
                          delay: 0.1 + gi * 0.25 + i * 0.05,
                          duration: 0.6,
                          ease: EASE_OUT,
                        }}
                        className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-fg/90"
                      >
                        {t}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <SkillsTable />
      </div>
    </section>
  );
}
