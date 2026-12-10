import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/features/portfolio/lib/utils';
import type { Project } from '@/features/portfolio/types';

/**
 * Project artwork. Uses `project.image` when provided; otherwise draws a
 * device mockup in code so the showcase looks finished before screenshots exist.
 * Hook-free so it renders in both server and client trees.
 */
export function ProjectPreview({
  project,
  className,
  priority,
  sizes = '(min-width: 1024px) 60vw, 100vw',
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [a, b] = project.accent;
  const style = { '--a': a, '--b': b } as CSSProperties;

  return (
    <div className={cn('relative size-full overflow-hidden bg-ink-900', className)} style={style}>
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: `radial-gradient(80% 70% at 15% 0%, color-mix(in srgb, ${a} 38%, transparent), transparent 60%), radial-gradient(70% 60% at 100% 100%, color-mix(in srgb, ${b} 30%, transparent), transparent 60%)`,
            }}
          />
          <div aria-hidden className="bg-dots absolute inset-0 opacity-50" />
          <div aria-hidden className="absolute inset-0">
            <Mockup kind={project.preview} />
          </div>
        </>
      )}
    </div>
  );
}

function Mockup({ kind }: { kind: Project['preview'] }) {
  switch (kind) {
    case 'phone-library':
      return (
        <>
          <Phone className="absolute top-[14%] left-[54%] w-[24%] rotate-[8deg] opacity-80">
            <LibraryDetail />
          </Phone>
          <Phone className="absolute top-[8%] left-[26%] w-[26%] -rotate-[4deg]">
            <LibraryHome />
          </Phone>
        </>
      );
    case 'phone-shop':
      return (
        <>
          <Phone className="absolute top-[14%] left-[54%] w-[24%] rotate-[8deg] opacity-80">
            <ShopCart />
          </Phone>
          <Phone className="absolute top-[8%] left-[26%] w-[26%] -rotate-[4deg]">
            <ShopHome />
          </Phone>
        </>
      );
    case 'phone-chat':
      return (
        <>
          <Phone className="absolute top-[12%] left-[22%] w-[24%] -rotate-[7deg] opacity-80">
            <ChatList />
          </Phone>
          <Phone className="absolute top-[7%] left-[48%] w-[26%] rotate-[3deg]">
            <ChatThread />
          </Phone>
        </>
      );
    case 'browser-dashboard':
      return (
        <>
          <Browser className="absolute top-[12%] left-[8%] w-[84%]">
            <Dashboard />
          </Browser>
          <div className="absolute right-[5%] bottom-[7%] w-[38%] rounded-lg border border-line-strong bg-ink-950/95 p-[2.2%] font-mono text-[clamp(6px,0.9vw,10px)] leading-relaxed shadow-2xl">
            <p className="text-muted">
              <span className="text-[var(--a)]">$</span> npm run lint
            </p>
            <p className="text-emerald-400">✓ oxlint · 0 problems</p>
            <p className="text-emerald-400">✓ eslint · 0 problems</p>
          </div>
        </>
      );
    case 'browser-landing':
      return (
        <>
          <Browser className="absolute top-[12%] left-[6%] w-[74%]">
            <Landing />
          </Browser>
          <Phone className="absolute top-[26%] right-[7%] w-[19%]">
            <LandingMobile />
          </Phone>
        </>
      );
    case 'terminal-api':
      return <ApiDocs />;
  }
}

/* ───────────── device frames ───────────── */
function Phone({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'rounded-[14%/7%] border border-white/15 bg-ink-950 p-[3%] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]',
        className,
      )}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[11%/5.4%] bg-ink-900">
        <div className="absolute top-[1.5%] left-1/2 z-10 h-[2.4%] w-[30%] -translate-x-1/2 rounded-full bg-ink-950" />
        {children}
      </div>
    </div>
  );
}

function Browser({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.4%/2.2%] border border-white/15 bg-ink-900 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]',
        className,
      )}
    >
      <div className="flex items-center gap-[1%] border-b border-line px-[2%] py-[1.4%]">
        <span className="size-[1.1%] min-h-1 min-w-1 rounded-full bg-white/25" />
        <span className="size-[1.1%] min-h-1 min-w-1 rounded-full bg-white/25" />
        <span className="size-[1.1%] min-h-1 min-w-1 rounded-full bg-white/25" />
        <span className="mx-auto h-[0.5em] w-[36%] rounded-full bg-white/[0.06]" />
      </div>
      <div className="relative aspect-[16/9]">{children}</div>
    </div>
  );
}

/* ───────────── screen contents (abstract UI) ───────────── */
const Bar = ({
  w,
  o = 0.25,
  h = '3%',
  className,
}: {
  w: string;
  o?: number;
  h?: string;
  className?: string;
}) => (
  <div
    className={cn('rounded-full', className)}
    style={{ width: w, height: h, background: `rgba(245,245,247,${o})` }}
  />
);

function LibraryHome() {
  const covers = ['var(--a)', 'var(--b)', '#F59E0B', '#F472B6', '#34D399', 'var(--a)'];
  return (
    <div className="flex h-full flex-col gap-[3%] p-[7%] pt-[16%]">
      <Bar w="45%" o={0.8} h="2.2%" />
      <Bar w="70%" o={0.2} h="1.6%" />
      <div className="mt-[3%] h-[6%] rounded-[30%/50%] border border-line bg-white/[0.05]" />
      <div className="mt-[2%] grid grid-cols-3 gap-[6%]">
        {covers.map((c, i) => (
          <div
            key={i}
            className="aspect-[2/3] rounded-[8%]"
            style={{ background: `linear-gradient(160deg, ${c}, rgba(0,0,0,0.4))` }}
          />
        ))}
      </div>
      <Bar w="40%" o={0.5} h="1.8%" className="mt-[4%]" />
      {[0, 1].map((i) => (
        <div
          key={i}
          className="flex items-center gap-[6%] rounded-[8%] border border-line bg-white/[0.03] p-[4%]"
        >
          <div
            className="aspect-[2/3] w-[16%] rounded-[10%]"
            style={{ background: i ? 'var(--b)' : 'var(--a)' }}
          />
          <div className="flex flex-1 flex-col gap-[10%]">
            <Bar w="80%" o={0.5} h="0.35em" />
            <Bar w="50%" o={0.2} h="0.3em" />
          </div>
        </div>
      ))}
    </div>
  );
}

function LibraryDetail() {
  return (
    <div className="flex h-full flex-col gap-[3%] p-[7%] pt-[16%]">
      <div
        className="mx-auto mt-[4%] aspect-[2/3] w-[52%] rounded-[6%] shadow-xl"
        style={{ background: 'linear-gradient(160deg, var(--b), var(--a))' }}
      />
      <Bar w="60%" o={0.8} h="2.2%" className="mx-auto mt-[4%]" />
      <Bar w="40%" o={0.25} h="1.6%" className="mx-auto" />
      <div className="mt-[4%] grid grid-cols-3 gap-[4%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[2.2em] rounded-[14%] border border-line bg-white/[0.04]" />
        ))}
      </div>
      <div
        className="mt-auto mb-[4%] h-[6.5%] rounded-[30%/50%]"
        style={{ background: 'var(--a)' }}
      />
    </div>
  );
}

function ShopHome() {
  return (
    <div className="flex h-full flex-col gap-[3%] p-[7%] pt-[16%]">
      <Bar w="40%" o={0.8} h="2.2%" />
      <div className="mt-[2%] h-[5.5%] rounded-[30%/50%] border border-line bg-white/[0.05]" />
      <div
        className="mt-[2%] h-[16%] rounded-[8%]"
        style={{ background: 'linear-gradient(135deg, var(--b), var(--a))' }}
      />
      <Bar w="35%" o={0.5} h="1.6%" className="mt-[2%]" />
      <div className="grid grid-cols-4 gap-[5%]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded-[18%] border border-line bg-white/[0.06]" />
        ))}
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          className="flex items-center gap-[6%] rounded-[8%] border border-line bg-white/[0.03] p-[4%]"
        >
          <div className="aspect-square w-[22%] rounded-[12%] bg-white/[0.08]" />
          <div className="flex flex-1 flex-col gap-[0.35em]">
            <Bar w="80%" o={0.5} h="0.35em" />
            <Bar w="45%" o={0.25} h="0.3em" />
          </div>
          <div className="h-[1.1em] w-[18%] rounded-[30%/50%]" style={{ background: 'var(--b)' }} />
        </div>
      ))}
    </div>
  );
}

function ShopCart() {
  return (
    <div className="flex h-full flex-col gap-[3%] p-[7%] pt-[16%]">
      <Bar w="45%" o={0.8} h="2.2%" />
      {[0, 1].map((i) => (
        <div
          key={i}
          className="flex items-center gap-[6%] rounded-[8%] border border-line bg-white/[0.03] p-[4%]"
        >
          <div className="aspect-square w-[24%] rounded-[12%] bg-white/[0.08]" />
          <div className="flex flex-1 flex-col gap-[0.35em]">
            <Bar w="75%" o={0.5} h="0.35em" />
            <Bar w="40%" o={0.25} h="0.3em" />
          </div>
        </div>
      ))}
      <div className="mt-[3%] flex flex-col gap-[0.5em] rounded-[8%] border border-line bg-white/[0.03] p-[5%]">
        {[70, 55, 60].map((w, i) => (
          <Bar key={i} w={`${w}%`} o={0.25} h="0.3em" />
        ))}
        <Bar w="85%" o={0.6} h="0.4em" className="mt-[0.3em]" />
      </div>
      <div
        className="mt-auto mb-[4%] h-[6.5%] rounded-[30%/50%]"
        style={{ background: 'var(--b)' }}
      />
    </div>
  );
}

function ChatList() {
  return (
    <div className="flex h-full flex-col gap-[4%] p-[7%] pt-[16%]">
      <Bar w="40%" o={0.8} h="2.2%" />
      <div className="h-[5.5%] rounded-[30%/50%] border border-line bg-white/[0.05]" />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="flex items-center gap-[7%]">
          <div
            className="aspect-square w-[20%] rounded-full"
            style={{ background: i % 2 ? 'var(--b)' : 'var(--a)', opacity: 1 - i * 0.12 }}
          />
          <div className="flex flex-1 flex-col gap-[0.3em]">
            <Bar w={`${70 - i * 6}%`} o={0.55} h="0.35em" />
            <Bar w="85%" o={0.18} h="0.3em" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatThread() {
  const msgs = [
    { me: false, w: '62%' },
    { me: true, w: '48%' },
    { me: false, w: '70%' },
    { me: true, w: '56%' },
    { me: true, w: '34%' },
    { me: false, w: '44%' },
  ];
  return (
    <div className="flex h-full flex-col p-[7%] pt-[16%]">
      <div className="flex items-center gap-[6%] border-b border-line pb-[5%]">
        <div className="aspect-square w-[14%] rounded-full" style={{ background: 'var(--a)' }} />
        <Bar w="38%" o={0.7} h="0.4em" />
      </div>
      <div className="flex flex-1 flex-col justify-end gap-[3%] py-[5%]">
        {msgs.map((m, i) => (
          <div
            key={i}
            className={cn(
              'h-[1.6em] rounded-[0.8em]',
              m.me ? 'self-end' : 'self-start bg-white/[0.08]',
            )}
            style={{
              width: m.w,
              background: m.me ? 'linear-gradient(120deg, var(--a), var(--b))' : undefined,
            }}
          />
        ))}
        <div className="flex gap-[1.5%] self-start rounded-[0.8em] bg-white/[0.08] px-[5%] py-[3%]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[0.35em] rounded-full bg-white/50" />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-[4%]">
        <div className="h-[1.9em] flex-1 rounded-full border border-line bg-white/[0.04]" />
        <div className="aspect-square w-[16%] rounded-full" style={{ background: 'var(--b)' }} />
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="absolute inset-0 flex">
      <div className="flex w-[18%] flex-col gap-[6%] border-r border-line p-[2.4%]">
        <div className="h-[5%] w-[60%] rounded" style={{ background: 'var(--a)' }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Bar key={i} w={`${80 - i * 8}%`} o={i === 0 ? 0.6 : 0.18} h="2.6%" />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[3%] p-[2.6%]">
        <div className="flex items-center justify-between">
          <Bar w="22%" o={0.7} h="0.5em" />
          <div className="aspect-square w-[4%] rounded-full bg-white/15" />
        </div>
        <div className="grid grid-cols-3 gap-[2%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-[6%] border border-line bg-white/[0.03] p-[6%]">
              <Bar w="50%" o={0.2} h="0.35em" />
              <Bar w="35%" o={0.75} h="0.7em" className="mt-[10%]" />
            </div>
          ))}
        </div>
        <div className="relative flex-1 rounded-[1.5%] border border-line bg-white/[0.02]">
          <svg
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full"
          >
            <defs>
              <linearGradient id="dash-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--a)" stopOpacity="0.4" />
                <stop offset="1" stopColor="var(--a)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 80 C 30 70, 50 40, 80 50 S 130 20, 160 35 S 220 60, 250 25 S 290 15, 300 10 L 300 100 L 0 100 Z"
              fill="url(#dash-fill)"
            />
            <path
              d="M0 80 C 30 70, 50 40, 80 50 S 130 20, 160 35 S 220 60, 250 25 S 290 15, 300 10"
              fill="none"
              stroke="var(--a)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 90 C 40 85, 70 70, 110 75 S 170 55, 210 62 S 270 45, 300 40"
              fill="none"
              stroke="var(--b)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="absolute inset-0 overflow-hidden p-[3.5%]">
      <div className="flex items-center justify-between">
        <div className="h-[0.6em] w-[10%] rounded" style={{ background: 'var(--a)' }} />
        <div className="flex w-[40%] justify-between">
          {[0, 1, 2, 3].map((i) => (
            <Bar key={i} w="18%" o={0.25} h="0.35em" />
          ))}
        </div>
      </div>
      <div
        className="absolute top-[18%] right-[-8%] aspect-square w-[46%] rounded-full blur-2xl"
        style={{
          background: 'radial-gradient(circle, var(--b), var(--a) 50%, transparent 70%)',
          opacity: 0.6,
        }}
      />
      <div className="relative mt-[9%] flex w-[55%] flex-col gap-[0.6em]">
        <Bar w="90%" o={0.9} h="1.1em" />
        <Bar w="70%" o={0.9} h="1.1em" />
        <Bar w="85%" o={0.25} h="0.4em" className="mt-[0.6em]" />
        <Bar w="60%" o={0.25} h="0.4em" />
        <div className="mt-[0.8em] flex gap-[4%]">
          <div className="h-[1.6em] w-[30%] rounded-full bg-white/90" />
          <div className="h-[1.6em] w-[26%] rounded-full border border-white/25" />
        </div>
      </div>
      <div className="absolute inset-x-[3.5%] bottom-[5%] grid grid-cols-4 gap-[2%]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-[3em] rounded-[8%] border border-line bg-white/[0.03]" />
        ))}
      </div>
    </div>
  );
}

function LandingMobile() {
  return (
    <div className="flex h-full flex-col gap-[4%] p-[8%] pt-[18%]">
      <div
        className="mx-auto mt-[6%] aspect-square w-[70%] rounded-full blur-md"
        style={{ background: 'radial-gradient(circle, var(--b), var(--a) 55%, transparent 72%)' }}
      />
      <Bar w="90%" o={0.85} h="0.6em" />
      <Bar w="70%" o={0.85} h="0.6em" />
      <Bar w="80%" o={0.2} h="0.3em" className="mt-[4%]" />
      <div className="mt-[6%] h-[1.4em] w-[60%] rounded-full bg-white/90" />
    </div>
  );
}

function ApiDocs() {
  const endpoints = [
    { m: 'GET', c: '#38BDF8', p: '/items' },
    { m: 'POST', c: '#34D399', p: '/items' },
    { m: 'GET', c: '#38BDF8', p: '/items/{id}' },
    { m: 'PUT', c: '#F59E0B', p: '/items/{id}' },
    { m: 'DELETE', c: '#F87171', p: '/items/{id}' },
    { m: 'POST', c: '#34D399', p: '/auth/token' },
  ];
  return (
    <div className="absolute inset-[9%_7%] grid grid-cols-[1.25fr_1fr] gap-[3%] font-mono text-[clamp(6px,1vw,11px)]">
      <div className="overflow-hidden rounded-[2.5%/3.5%] border border-white/15 bg-ink-900/95 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-[5%] py-[3.5%]">
          <span className="text-fg/80">API · v1</span>
          <span className="rounded-full border border-line px-[3%] text-muted">OAS 3.1</span>
        </div>
        <div className="flex flex-col gap-[0.5em] p-[4%]">
          {endpoints.map((e, i) => (
            <div
              key={i}
              className="flex items-center gap-[4%] rounded-md border px-[3%] py-[2.2%]"
              style={{ borderColor: `${e.c}40`, background: `${e.c}12` }}
            >
              <span
                className="w-[22%] rounded px-[3%] py-[1%] text-center font-semibold text-ink-950"
                style={{ background: e.c }}
              >
                {e.m}
              </span>
              <span className="truncate text-fg/80">{e.p}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[14%] flex flex-col overflow-hidden rounded-[3%/2.5%] border border-white/15 bg-ink-950/95 shadow-2xl">
        <div className="flex items-center gap-[4%] border-b border-line px-[6%] py-[4.5%]">
          <span className="text-emerald-400">200</span>
          <span className="text-muted">application/json</span>
        </div>
        <pre className="flex-1 overflow-hidden p-[6%] leading-[1.7] whitespace-pre text-fg/80">
          {'{\n  '}
          <span className="text-sky">&quot;id&quot;</span>
          {': '}
          <span className="text-amber-300">42</span>
          {',\n  '}
          <span className="text-sky">&quot;name&quot;</span>
          {': '}
          <span className="text-emerald-300">&quot;…&quot;</span>
          {',\n  '}
          <span className="text-sky">&quot;active&quot;</span>
          {': '}
          <span className="text-violet-soft">true</span>
          {'\n}'}
        </pre>
      </div>
    </div>
  );
}
