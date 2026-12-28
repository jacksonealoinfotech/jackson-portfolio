import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLayoutEffect, useRef, useState } from 'react';

import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SplitText } from '@/features/portfolio/components/ui/SplitText';
import { workflow } from '@/features/portfolio/data/content';
import { useMediaQuery, usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { pad } from '@/features/portfolio/lib/utils';
import type { WorkflowStep } from '@/features/portfolio/types';

/**
 * Desktop: the section pins and the steps travel horizontally with scroll.
 * Mobile / reduced motion: a vertical sequence with scroll reveals.
 */
export function Workflow() {
  const desktop = useMediaQuery('(min-width: 1024px)');
  const reduce = usePrefersReducedMotion();
  const horizontal = desktop && !reduce;

  return (
    <section
      id="workflow"
      aria-labelledby="workflow-title"
      className="relative z-10 -mt-10 rounded-t-[2rem] border-t border-line bg-ink-950 sm:-mt-12 sm:rounded-t-[3rem]"
    >
      {horizontal ? <HorizontalTrack /> : <VerticalList />}
    </section>
  );
}

function Heading() {
  return (
    <div className="max-w-xl">
      <Reveal y={12} className="label-mono mb-6 flex items-center gap-3 text-muted">
        <span className="text-violet-soft">06</span>
        <span className="h-px w-10 bg-line-strong" />
        <span>Process</span>
      </Reveal>
      <SplitText
        id="workflow-title"
        text={'How I Build\n*Products*'}
        className="text-[clamp(2.5rem,6.4vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.045em]"
      />
      <Reveal delay={0.15}>
        <p className="mt-6 max-w-md leading-relaxed text-pretty text-muted md:text-lg">
          Six steps I follow on every project — small enough to stay flexible, structured enough
          that nothing important gets skipped.
        </p>
      </Reveal>
    </div>
  );
}

function HorizontalTrack() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  return (
    <div ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div aria-hidden className="bg-grid absolute inset-0 opacity-40 mask-fade-y" />
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="relative flex w-max items-stretch gap-6 pr-[8vw] pl-[max(3rem,calc((100vw-88rem)/2+3rem))]"
        >
          <div className="flex w-[30rem] shrink-0 flex-col justify-center pr-10">
            <Heading />
          </div>
          {workflow.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} />
          ))}
        </motion.div>

        {/* progress */}
        <div className="container-page relative mt-12 flex items-center gap-4">
          <span className="label-mono text-subtle">01</span>
          <div className="relative h-px flex-1 bg-line">
            <motion.div
              style={{ scaleX: bar }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-violet to-sky"
            />
          </div>
          <span className="label-mono text-subtle">{pad(workflow.length)}</span>
        </div>
      </div>
    </div>
  );
}

function StepCard({ step, index }: { step: WorkflowStep; index: number }) {
  return (
    <article className="group relative flex h-[min(30rem,62vh)] w-[22rem] shrink-0 flex-col overflow-hidden rounded-[1.75rem] border border-line bg-ink-900/70 p-8 transition-colors duration-500 hover:border-line-strong xl:w-[24rem]">
      <span
        aria-hidden
        className="absolute -top-24 -right-24 size-56 rounded-full bg-violet/0 blur-3xl transition-colors duration-700 group-hover:bg-violet/20"
      />
      <div className="flex items-center justify-between">
        <span className="label-mono text-violet-soft">Step {pad(index + 1)}</span>
        <span aria-hidden className="h-px w-16 bg-gradient-to-r from-line-strong to-transparent" />
      </div>
      <span
        aria-hidden
        className="mt-6 font-serif text-[7rem] leading-[0.8] text-white/[0.09] italic transition-colors duration-700 group-hover:text-violet-soft/60"
      >
        {pad(index + 1)}
      </span>
      <h3 className="mt-auto text-4xl font-semibold tracking-[-0.04em]">{step.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
      <ul className="mt-8 space-y-2 border-t border-line pt-6">
        {step.detail.map((d) => (
          <li key={d} className="flex items-center gap-3 text-sm text-fg/80">
            <span aria-hidden className="size-1.5 rounded-full bg-sky/70" />
            {d}
          </li>
        ))}
      </ul>
    </article>
  );
}

function VerticalList() {
  return (
    <div className="section-pad">
      <div className="container-page">
        <Heading />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2">
          {workflow.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: (i % 2) * 0.08 }}
              className="relative overflow-hidden rounded-3xl border border-line bg-ink-900/60 p-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="label-mono text-violet-soft">Step {pad(i + 1)}</span>
                <span aria-hidden className="font-serif text-5xl leading-none text-white/10 italic">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-[-0.04em]">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {step.detail.map((d) => (
                  <li
                    key={d}
                    className="rounded-full border border-line px-3 py-1 text-xs text-fg/75"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
