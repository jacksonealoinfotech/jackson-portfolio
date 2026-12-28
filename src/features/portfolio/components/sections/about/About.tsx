import { CountUp } from '@/features/portfolio/components/ui/CountUp';
import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SplitText } from '@/features/portfolio/components/ui/SplitText';
import { about, stats } from '@/features/portfolio/data/content';
import { cn, pad } from '@/features/portfolio/lib/utils';

import { Portrait } from './Portrait';

export function About() {
  const visibleStats = stats.filter((s) => s.value !== null);
  const [lead, ...rest] = about.intro.split(/(?<=\.)\s/);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-pad relative overflow-x-clip"
    >
      <div className="container-page">
        <div className="grid gap-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-24">
          <div className="pt-8 lg:sticky lg:top-28 lg:self-start">
            <Portrait />
          </div>

          <div>
            <Reveal y={12} className="label-mono mb-6 flex items-center gap-3 text-muted">
              <span className="text-violet-soft">01</span>
              <span className="h-px w-10 bg-line-strong" />
              <span>About</span>
            </Reveal>
            <SplitText
              id="about-title"
              text="A Little *About* Me"
              className="text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
            />

            <Reveal delay={0.1}>
              <p className="mt-10 text-[clamp(1.25rem,2vw,1.6rem)] leading-snug font-medium tracking-[-0.02em] text-balance text-fg">
                {lead}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted md:text-lg">
                {rest.join(' ')}
              </p>
            </Reveal>

            <ul className="mt-14 border-t border-line">
              {about.pillars.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.title}
                  delay={i * 0.08}
                  className="group grid gap-2 border-b border-line py-6 sm:grid-cols-[3rem_10rem_1fr] sm:gap-6"
                >
                  <span className="label-mono pt-1 text-subtle transition-colors group-hover:text-sky">
                    {pad(i + 1)}
                  </span>
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="leading-relaxed text-muted">{p.text}</p>
                </Reveal>
              ))}
            </ul>

            {visibleStats.length > 0 && (
              <dl
                className={cn(
                  'mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line',
                  ['', 'sm:grid-cols-1', 'sm:grid-cols-2', 'sm:grid-cols-3', 'sm:grid-cols-4'][
                    visibleStats.length
                  ],
                )}
              >
                {visibleStats.map((s, i) => (
                  <Reveal
                    key={s.label}
                    delay={i * 0.06}
                    className={cn(
                      'flex flex-col-reverse justify-end gap-3 bg-ink-950 p-5 sm:p-6',
                      visibleStats.length % 2 === 1 &&
                        i === visibleStats.length - 1 &&
                        'col-span-2 sm:col-span-1',
                    )}
                  >
                    <dt className="text-xs leading-snug text-muted">{s.label}</dt>
                    <dd className="text-4xl leading-none font-semibold tracking-[-0.04em] tabular-nums md:text-5xl">
                      <CountUp value={s.value ?? 0} suffix={s.suffix} />
                    </dd>
                  </Reveal>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
