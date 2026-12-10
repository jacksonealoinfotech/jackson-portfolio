import { MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import { siteConfig } from '@/features/portfolio/config/site';

/**
 * Portrait with parallax + decorative layers. Shows the photo from
 * `siteConfig.avatar` when set, otherwise an editorial monogram.
 */
export function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const cardY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [-40, 140]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md lg:mx-0">
      {/* offset frame */}
      <div
        aria-hidden
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-line"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line-strong bg-ink-800">
        <motion.div style={{ y: imgY }} className="absolute -inset-[10%]">
          {siteConfig.avatar ? (
            <img
              src={siteConfig.avatar}
              alt={`Portrait of ${siteConfig.name}`}
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          ) : (
            <div className="relative size-full">
              <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_20%_10%,rgba(139,92,246,0.55),transparent_55%),radial-gradient(90%_70%_at_90%_90%,rgba(56,189,248,0.35),transparent_60%)]" />
              <div className="bg-dots absolute inset-0 opacity-60" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-serif text-[clamp(8rem,22vw,13rem)] leading-none text-fg/90 italic">
                  {siteConfig.initials}
                </span>
              </div>
            </div>
          )}
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/90 to-transparent"
        />
        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-lg font-medium tracking-tight">{siteConfig.name}</p>
            <p className="text-sm text-muted">{siteConfig.role}</p>
          </div>
          <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-fg/90">
            <MapPin className="size-3.5" strokeWidth={1.75} />
            {siteConfig.location}
          </span>
        </div>
      </div>

      {/* rotating badge */}
      <motion.div
        aria-hidden
        style={{ rotate: badgeRotate }}
        className="absolute -top-8 -right-4 grid size-28 place-items-center rounded-full border border-line-strong bg-ink-950/80 backdrop-blur sm:-right-8 sm:size-32"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full p-1.5">
          <defs>
            <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="fill-muted font-mono text-[8.4px] tracking-[0.2em] uppercase">
            <textPath href="#badge-circle">Mobile • Web • Backend • Product •</textPath>
          </text>
        </svg>
        <span className="size-3 rounded-full bg-gradient-to-br from-violet to-sky" />
      </motion.div>

      {/* floating stack card */}
      <motion.div
        style={{ y: cardY }}
        className="glass absolute top-[38%] -left-3 hidden rounded-2xl sm:block px-4 py-3 shadow-2xl sm:-left-10"
      >
        <p className="label-mono text-[10px] text-subtle">Current stack</p>
        <p className="mt-1 font-mono text-sm">
          <span className="text-sky">Flutter</span> ·{' '}
          <span className="text-violet-soft">Next.js</span> ·{' '}
          <span className="text-emerald-300">FastAPI</span>
        </p>
      </motion.div>
    </div>
  );
}
