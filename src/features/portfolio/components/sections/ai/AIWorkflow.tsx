import { ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';
import { aiCapabilities, aiPrinciples } from '@/features/portfolio/data/content';
import { usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn, pad } from '@/features/portfolio/lib/utils';

const CX = 300;
const CY = 200;
const ORBIT = 92;

export function AIWorkflow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-20% 0px' });
  const reduce = usePrefersReducedMotion();

  // gently cycle through capabilities while visible and not being explored
  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % aiCapabilities.length);
    }, 3200);
    return () => {
      clearInterval(id);
    };
  }, [inView, paused, reduce]);

  const sats = aiCapabilities.map((_, i) => {
    const angle = (i / aiCapabilities.length) * Math.PI * 2 - Math.PI / 2;
    return { x: CX + Math.cos(angle) * ORBIT, y: CY + Math.sin(angle) * ORBIT };
  });

  return (
    <section id="ai" aria-labelledby="ai-title" className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/3 h-[36rem] w-[36rem] -translate-y-1/2 rounded-full bg-violet/[0.12] blur-[150px]"
      />
      <div className="container-page relative">
        <SectionHeading
          id="ai-title"
          index="07"
          eyebrow="Beyond coding"
          title="Building Smarter With *Modern Tools*"
          description="AI-assisted tools are part of my workflow — a way to move faster on the routine parts so more time goes into architecture, quality and the details users notice. They support my engineering; they don't replace it."
        />

        <div
          ref={ref}
          className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14"
          onMouseEnter={() => {
            setPaused(true);
          }}
          onMouseLeave={() => {
            setPaused(false);
          }}
        >
          {/* diagram */}
          <Reveal className="relative overflow-hidden rounded-[1.75rem] border border-line bg-ink-900/50">
            <div aria-hidden className="bg-dots absolute inset-0 opacity-50" />
            <svg
              viewBox="0 0 600 400"
              className="relative w-full"
              role="img"
              aria-labelledby="ai-diagram-desc"
            >
              <desc id="ai-diagram-desc">
                Diagram: the developer works with AI tools to build the product, and every output is
                reviewed, tested and iterated by the developer.
              </desc>
              <defs>
                <linearGradient id="ai-flow" x1="0" x2="1">
                  <stop offset="0" stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>
                <radialGradient id="ai-core">
                  <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* links */}
              <path
                id="ai-p1"
                d="M110 200 C 170 200, 190 200, 240 200"
                stroke="url(#ai-flow)"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                id="ai-p2"
                d="M360 200 C 410 200, 430 200, 490 200"
                stroke="url(#ai-flow)"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                id="ai-p3"
                d="M490 232 C 470 330, 130 330, 110 232"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                fill="none"
                className="animate-dash"
              />
              <text
                x="300"
                y="336"
                textAnchor="middle"
                fontSize="11"
                fill="#969BA8"
                fontFamily="var(--font-mono)"
                letterSpacing="1.5"
              >
                REVIEW · TEST · ITERATE
              </text>

              {!reduce &&
                ['ai-p1', 'ai-p2'].map((id, i) =>
                  [0, 1].map((k) => (
                    <circle key={`${id}-${k}`} r="3" fill="#E9E4FF">
                      <animateMotion
                        dur="2.2s"
                        repeatCount="indefinite"
                        begin={`${i * 0.5 + k * 1.1}s`}
                      >
                        <mpath href={`#${id}`} />
                      </animateMotion>
                    </circle>
                  )),
                )}

              {/* AI core */}
              <circle cx={CX} cy={CY} r="130" fill="url(#ai-core)" />
              <circle cx={CX} cy={CY} r={ORBIT} fill="none" stroke="rgba(255,255,255,0.08)" />
              <motion.g
                style={{ originX: `${CX}px`, originY: `${CY}px` }}
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx={CX}
                  cy={CY}
                  r={ORBIT + 22}
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="1 7"
                />
              </motion.g>
              {sats.map((s, i) => (
                <g key={i}>
                  <line
                    x1={CX}
                    y1={CY}
                    x2={s.x}
                    y2={s.y}
                    stroke={i === active ? '#38BDF8' : 'rgba(255,255,255,0.06)'}
                    strokeWidth={i === active ? 1.5 : 1}
                    style={{ transition: 'stroke 0.5s' }}
                  />
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={i === active ? 9 : 5}
                    fill={i === active ? '#38BDF8' : '#1C202B'}
                    stroke={i === active ? 'rgba(56,189,248,0.35)' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={i === active ? 8 : 1}
                    style={{ transition: 'all 0.5s cubic-bezier(0.16,1,0.3,1)', cursor: 'pointer' }}
                    onMouseEnter={() => {
                      setActive(i);
                    }}
                  />
                </g>
              ))}
              <circle cx={CX} cy={CY} r="44" fill="#151821" stroke="rgba(139,92,246,0.6)" />
              <text
                x={CX}
                y={CY - 2}
                textAnchor="middle"
                fontSize="13"
                fill="#F5F5F7"
                fontWeight="600"
              >
                AI Tools
              </text>
              <text
                x={CX}
                y={CY + 15}
                textAnchor="middle"
                fontSize="9"
                fill="#969BA8"
                fontFamily="var(--font-mono)"
              >
                assist
              </text>

              {/* developer */}
              <g>
                <circle cx="80" cy="200" r="36" fill="#151821" stroke="rgba(255,255,255,0.2)" />
                <text
                  x="80"
                  y="198"
                  textAnchor="middle"
                  fontSize="16"
                  fill="#F5F5F7"
                  fontFamily="var(--font-mono)"
                >
                  {'</>'}
                </text>
                <text
                  x="80"
                  y="256"
                  textAnchor="middle"
                  fontSize="12"
                  fill="#F5F5F7"
                  fontWeight="600"
                >
                  Developer
                </text>
                <text
                  x="80"
                  y="272"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#969BA8"
                  fontFamily="var(--font-mono)"
                >
                  decides · owns
                </text>
              </g>
              {/* product */}
              <g>
                <rect x="490" y="166" width="68" height="68" rx="18" fill="#F5F5F7" />
                <rect x="504" y="182" width="40" height="5" rx="2.5" fill="#08090D" />
                <rect x="504" y="193" width="28" height="4" rx="2" fill="#969BA8" />
                <rect x="504" y="206" width="40" height="14" rx="4" fill="#8B5CF6" />
                <text
                  x="524"
                  y="256"
                  textAnchor="middle"
                  fontSize="12"
                  fill="#F5F5F7"
                  fontWeight="600"
                >
                  Product
                </text>
                <text
                  x="524"
                  y="272"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#969BA8"
                  fontFamily="var(--font-mono)"
                >
                  shipped · tested
                </text>
              </g>
            </svg>

            <div className="relative border-t border-line px-6 py-5 sm:px-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="text-sm text-muted"
                  aria-live="polite"
                >
                  <span className="text-fg">{aiCapabilities[active]?.title}:</span>{' '}
                  {aiCapabilities[active]?.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </Reveal>

          {/* capability list */}
          <div className="flex flex-col">
            <ul className="border-t border-line">
              {aiCapabilities.map((c, i) => (
                <li key={c.title} className="border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setActive(i);
                    }}
                    onFocus={() => {
                      setActive(i);
                    }}
                    onClick={() => {
                      setActive(i);
                    }}
                    aria-pressed={i === active}
                    className="group flex w-full items-center gap-5 py-4 text-left"
                    data-cursor="hover"
                  >
                    <span
                      className={cn(
                        'label-mono w-6 transition-colors',
                        i === active ? 'text-sky' : 'text-subtle',
                      )}
                    >
                      {pad(i + 1)}
                    </span>
                    <span
                      className={cn(
                        'flex-1 text-lg font-medium tracking-tight transition-all duration-500 sm:text-xl',
                        i === active
                          ? 'translate-x-1 text-fg'
                          : 'text-fg/50 group-hover:text-fg/80',
                      )}
                    >
                      {c.title}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        'h-px bg-gradient-to-r from-violet to-sky transition-all duration-500',
                        i === active ? 'w-10' : 'w-0',
                      )}
                    />
                  </button>
                </li>
              ))}
            </ul>

            <Reveal delay={0.1} className="mt-8 rounded-2xl border border-line bg-ink-900/60 p-6">
              <p className="flex items-center gap-2.5 text-sm font-medium">
                <ShieldCheck className="size-4 text-emerald-400" strokeWidth={1.75} />
                How I use AI responsibly
              </p>
              <ul className="mt-4 space-y-2.5">
                {aiPrinciples.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-fg/30" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
