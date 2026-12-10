import type { CSSProperties } from 'react';

import type { Service } from '@/features/portfolio/types';

/** Abstract, hover-animated visuals (pure CSS — no JS). Parent must have `group`. */
export function ServiceVisual({ kind }: { kind: Service['visual'] }) {
  switch (kind) {
    case 'mobile':
      return (
        <div className="relative h-full w-full">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 aspect-[9/18] h-full rounded-[18%/9%] border border-paper-ink/15 bg-white shadow-[0_20px_40px_-18px_rgba(11,12,16,0.35)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform:var(--base)] group-hover:[transform:var(--hover)]"
              style={
                {
                  zIndex: i === 1 ? 2 : 1,
                  '--base': `translate(-50%,-50%) rotate(${(i - 1) * 6}deg)`,
                  '--hover': `translate(calc(-50% + ${(i - 1) * 85}%), -50%) rotate(${(i - 1) * 10}deg)`,
                } as CSSProperties
              }
            >
              <div className="m-[10%] mt-[22%] space-y-[10%]">
                <div className="h-1.5 w-1/2 rounded-full bg-paper-ink/70" />
                <div
                  className="aspect-[4/3] rounded-md"
                  style={{ background: i === 1 ? '#8B5CF6' : i === 0 ? '#38BDF8' : '#0B0C10' }}
                />
                <div className="h-1 w-3/4 rounded-full bg-paper-ink/15" />
                <div className="h-1 w-2/3 rounded-full bg-paper-ink/15" />
              </div>
            </div>
          ))}
        </div>
      );
    case 'web':
      return (
        <div className="relative mx-auto h-full w-[86%] max-w-80">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-paper-ink/15 bg-white shadow-[0_20px_40px_-18px_rgba(11,12,16,0.35)]">
            <div className="flex gap-1 border-b border-paper-ink/10 px-3 py-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 rounded-full bg-paper-ink/20" />
              ))}
            </div>
            <div className="grid grid-cols-6 grid-rows-3 gap-1.5 p-3" style={{ height: '8.5rem' }}>
              <div className="col-span-4 row-span-2 rounded-md bg-paper-ink transition-all duration-700 group-hover:col-span-2" />
              <div className="col-span-2 row-span-1 rounded-md bg-violet/80 transition-all duration-700 group-hover:col-span-4" />
              <div className="col-span-2 row-span-1 rounded-md bg-paper-ink/10" />
              <div className="col-span-2 row-span-1 rounded-md bg-paper-ink/10 transition-all duration-700 group-hover:bg-sky/70" />
              <div className="col-span-4 row-span-1 rounded-md bg-paper-ink/10" />
            </div>
          </div>
        </div>
      );
    case 'api':
      return (
        <svg viewBox="0 0 300 160" className="h-full w-full" fill="none" aria-hidden>
          <path
            id="svc-api-a"
            d="M40 80 C 100 80, 100 30, 150 30 S 210 80, 260 80"
            stroke="rgba(11,12,16,0.18)"
            strokeWidth="1.5"
          />
          <path
            d="M40 80 C 100 80, 100 130, 150 130 S 210 80, 260 80"
            stroke="rgba(11,12,16,0.18)"
            strokeWidth="1.5"
          />
          <path
            d="M40 80 C 100 80, 100 30, 150 30 S 210 80, 260 80"
            stroke="#8B5CF6"
            strokeWidth="2"
            strokeDasharray="6 10"
            className="animate-dash opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <path
            d="M260 80 C 210 80, 210 130, 150 130 S 100 80, 40 80"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="6 10"
            className="animate-dash opacity-0 transition-opacity delay-150 duration-500 group-hover:opacity-100"
          />
          {[
            { x: 40, y: 80, l: 'App' },
            { x: 150, y: 30, l: 'Auth' },
            { x: 150, y: 130, l: 'DB' },
            { x: 260, y: 80, l: 'API' },
          ].map((n) => (
            <g key={n.l}>
              <rect
                x={n.x - 26}
                y={n.y - 14}
                width="52"
                height="28"
                rx="8"
                fill="#fff"
                stroke="rgba(11,12,16,0.2)"
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                fontSize="11"
                fontFamily="var(--font-mono)"
                fill="#0B0C10"
              >
                {n.l}
              </text>
            </g>
          ))}
        </svg>
      );
    case 'ui':
      return (
        <div className="relative mx-auto h-full w-[80%] max-w-72">
          <div className="absolute inset-x-0 top-1/2 h-32 -translate-y-1/2 rounded-xl border border-dashed border-paper-ink/25 bg-white/60">
            <div className="absolute top-4 left-4 h-2 w-24 rounded-full bg-paper-ink/80" />
            <div className="absolute top-9 left-4 h-1.5 w-36 rounded-full bg-paper-ink/15" />
            {/* selection */}
            <div className="absolute right-4 bottom-4 left-4 h-10 rounded-lg bg-paper-ink transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:right-24 group-hover:bg-violet">
              {['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'].map(
                (p) => (
                  <span key={p} className={`absolute size-2 border border-sky bg-white ${p}`} />
                ),
              )}
            </div>
            {/* cursor */}
            <svg
              viewBox="0 0 24 24"
              className="absolute right-20 bottom-1 size-5 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-14"
              aria-hidden
            >
              <path d="M4 3l7 17 2.5-7L21 10z" fill="#0B0C10" stroke="#fff" strokeWidth="1.2" />
            </svg>
          </div>
          <span className="absolute -top-1 right-0 rounded-full bg-sky px-2 py-0.5 font-mono text-[10px] text-paper-ink">
            Figma → Code
          </span>
        </div>
      );
  }
}
