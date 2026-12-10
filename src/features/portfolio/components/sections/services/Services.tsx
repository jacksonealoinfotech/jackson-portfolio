import { ArrowUpRight } from 'lucide-react';

import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';
import { services } from '@/features/portfolio/data/content';
import { cn } from '@/features/portfolio/lib/utils';

import { ServiceVisual } from './ServiceVisual';

const SPANS = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

/** Light "paper" section — the deliberate tonal break in the dark page. */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-pad relative isolate overflow-hidden rounded-t-[2rem] bg-paper text-paper-ink sm:rounded-t-[3rem]"
    >
      <div
        aria-hidden
        className="bg-grid-paper absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]"
      />
      <div className="container-page">
        <SectionHeading
          id="services-title"
          tone="light"
          index="05"
          eyebrow="What I do"
          title="Turning Ideas Into *Products*"
          description="End-to-end development across the stack — so the app, the interface and the API behind it are designed to work together from day one."
        />

        <ul className="mt-16 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 2) * 0.1} className={cn('min-w-0', SPANS[i])}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-paper-line bg-white/70 p-6 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(11,12,16,0.35)] sm:p-8">
                <div className="flex items-start justify-between">
                  <span className="font-serif text-5xl leading-none text-paper-ink/25 italic transition-colors duration-500 group-hover:text-violet">
                    {s.id}
                  </span>
                  <span className="grid size-11 place-items-center rounded-full border border-paper-line transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-paper-ink group-hover:text-paper">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>

                <div className="relative my-8 h-44 sm:h-48" aria-hidden>
                  <ServiceVisual kind={s.visual} />
                </div>

                <h3 className="mt-auto text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-pretty text-paper-muted">
                  {s.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-paper-line px-3 py-1 font-mono text-[11px] text-paper-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
