import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SplitText } from '@/features/portfolio/components/ui/SplitText';
import { experience, yearsBuilding } from '@/features/portfolio/data/experience';

import { Timeline } from './Timeline';

export function Experience() {
  const roles = experience.filter((e) => e.kind === 'work' || e.kind === 'internship').length;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-pad relative overflow-hidden border-t border-line"
    >
      <div
        aria-hidden
        className="bg-dots pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-40 [mask-image:linear-gradient(to_left,#000,transparent)]"
      />
      <div className="container-page relative grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal y={12} className="label-mono mb-6 flex items-center gap-3 text-muted">
            <span className="text-violet-soft">04</span>
            <span className="h-px w-10 bg-line-strong" />
            <span>Experience</span>
          </Reveal>
          <SplitText
            id="experience-title"
            text={'My Journey\n*So Far*'}
            className="text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm leading-relaxed text-pretty text-muted md:text-lg">
              Building Flutter apps end to end since 2024 — from my own Play Store product to
              full-time roles shipping apps for clients.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex gap-10">
            <div>
              <p className="text-4xl font-semibold tracking-[-0.04em]">
                {String(roles).padStart(2, '0')}
              </p>
              <p className="mt-1 text-xs text-muted">Roles</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-[-0.04em]">
                {yearsBuilding}+
              </p>
              <p className="mt-1 text-xs text-muted">Years building apps</p>
            </div>
          </Reveal>
        </div>

        <Timeline />
      </div>
    </section>
  );
}
