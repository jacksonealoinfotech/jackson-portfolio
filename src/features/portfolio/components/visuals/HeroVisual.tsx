import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { type PointerEvent, useEffect, useState } from 'react';

import { useFinePointer, usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { EASE_OUT } from '@/features/portfolio/lib/motion';

import { CodeTyper } from './CodeTyper';

const LABELS = [
  { text: 'Flutter', x: '10%', y: '-1%', z: 140, delay: 0 },
  { text: 'Next.js', x: '76%', y: '-4%', z: 150, delay: 0.8 },
  { text: 'FastAPI', x: '84%', y: '44%', z: 170, delay: 1.6 },
  { text: 'TypeScript', x: '-6%', y: '17%', z: 160, delay: 2.2 },
  { text: 'Python', x: '40%', y: '93%', z: 150, delay: 1.1 },
];

/**
 * Hero composition: an editor, a phone and a terminal layered in 3D space.
 * Tilts towards the pointer on desktop; static on touch / reduced motion.
 */
export function HeroVisual() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const interactive = fine && !reduce;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 20 });
  const glareX = useTransform(mx, [-0.5, 0.5], ['20%', '80%']);
  const glareY = useTransform(my, [-0.5, 0.5], ['10%', '90%']);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.07), transparent 50%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.5 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto aspect-[1/0.92] w-full max-w-[34rem] [perspective:1400px] sm:aspect-[1/0.86]"
      aria-hidden
    >
      {/* orbit rings */}
      <svg viewBox="0 0 500 500" className="absolute inset-[-8%] size-[116%] opacity-70">
        <defs>
          <linearGradient id="ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8B5CF6" stopOpacity="0.6" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="250" r="235" fill="none" stroke="rgba(255,255,255,0.06)" />
        <circle
          cx="250"
          cy="250"
          r="190"
          fill="none"
          stroke="url(#ring)"
          strokeDasharray="2 10"
          className="animate-dash"
        />
        <circle cx="250" cy="250" r="140" fill="none" stroke="rgba(255,255,255,0.05)" />
      </svg>

      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="absolute inset-0"
      >
        {/* glow */}
        <div className="absolute top-[18%] left-[22%] size-[60%] rounded-full bg-violet/30 blur-[90px]" />

        {/* editor window */}
        <motion.div
          style={{ z: 0 }}
          className="absolute top-[7%] right-0 h-[60%] w-[82%] overflow-hidden rounded-2xl border border-line-strong bg-ink-900/90 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
            <span className="size-2.5 rounded-full bg-[#FF5F57]/80" />
            <span className="size-2.5 rounded-full bg-[#FEBC2E]/80" />
            <span className="size-2.5 rounded-full bg-[#28C840]/80" />
            <span className="label-mono ml-3 text-[10px] text-subtle">~/workspace</span>
          </div>
          <div className="h-[calc(100%-37px)]">
            <CodeTyper />
          </div>
          {interactive && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{ background: glare }}
            />
          )}
        </motion.div>

        {/* phone */}
        <motion.div
          style={{ z: 70 }}
          className="absolute bottom-[1%] left-[1%] w-[28%] rounded-[1.4rem] border border-line-strong bg-ink-950 p-1.5 shadow-[0_40px_60px_-20px_rgba(0,0,0,0.9)]"
        >
          <PhoneScreen />
        </motion.div>

        {/* terminal */}
        <motion.div
          style={{ z: 120 }}
          className="absolute right-[3%] bottom-[6%] w-[56%] overflow-hidden rounded-xl border border-line-strong bg-ink-800/95 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur"
        >
          <Terminal />
        </motion.div>

        {/* floating labels */}
        {LABELS.map((l) => (
          <motion.span
            key={l.text}
            style={{ left: l.x, top: l.y, z: l.z }}
            className="glass absolute hidden rounded-full px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-fg/90 shadow-lg sm:block"
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{
              duration: 5 + l.delay,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: l.delay,
            }}
          >
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-sky align-middle" />
            {l.text}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}

function PhoneScreen() {
  return (
    <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-ink-800 to-ink-900">
      <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-ink-950" />
      <div className="space-y-2 p-2.5 pt-3">
        <div className="h-1.5 w-1/2 rounded bg-fg/70" />
        <div className="h-1 w-3/4 rounded bg-fg/20" />
        <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-violet/80 to-sky/60 p-2">
          <div className="h-1 w-1/2 rounded bg-white/80" />
          <div className="mt-1 h-1 w-1/3 rounded bg-white/50" />
        </div>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="flex items-center gap-1.5 rounded-md border border-line bg-ink-700/60 p-1.5"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 + i * 0.15, duration: 0.6, ease: EASE_OUT }}
          >
            <div className="size-4 shrink-0 rounded bg-fg/15" />
            <div className="flex-1 space-y-1">
              <div className="h-1 w-3/4 rounded bg-fg/40" />
              <div className="h-1 w-1/2 rounded bg-fg/15" />
            </div>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-x-2.5 bottom-2 flex justify-around rounded-lg border border-line bg-ink-950/70 py-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`size-1.5 rounded-full ${i === 0 ? 'bg-sky' : 'bg-fg/25'}`} />
        ))}
      </div>
    </div>
  );
}

const LOG = [
  { m: 'GET', p: '/api/projects', s: '200', t: '12ms' },
  { m: 'POST', p: '/api/auth/login', s: '200', t: '48ms' },
  { m: 'GET', p: '/api/users/me', s: '200', t: '9ms' },
  { m: 'PATCH', p: '/api/books/42', s: '204', t: '21ms' },
  { m: 'GET', p: '/api/messages', s: '200', t: '15ms' },
];

function Terminal() {
  const reduce = usePrefersReducedMotion();
  const [tick, setTick] = useState(3);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 1800);
    return () => {
      clearInterval(id);
    };
  }, [reduce]);

  const rows = Array.from({ length: 3 }, (_, i) => {
    const idx = (tick - 3 + i) % LOG.length;
    return { ...LOG[idx], key: tick - 3 + i };
  });

  return (
    <div className="font-mono text-[10px] leading-relaxed sm:text-[10.5px]">
      <div className="flex items-center justify-between border-b border-line px-3 py-2 text-subtle">
        <span>zsh — api</span>
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-400" /> live
        </span>
      </div>
      <div className="space-y-1 px-3 py-2.5">
        <p className="text-muted">
          <span className="text-violet-soft">$</span> uvicorn main:app --reload
        </p>
        <div className="relative h-[4.6em] overflow-hidden">
          {rows.map((r, i) => (
            <motion.p
              key={r.key}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.45 + i * 0.27, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="flex gap-2 whitespace-nowrap"
            >
              <span className="w-9 text-sky">{r.m}</span>
              <span className="flex-1 truncate text-fg/80">{r.p}</span>
              <span className="text-emerald-400">{r.s}</span>
              <span className="w-8 text-right text-subtle">{r.t}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
