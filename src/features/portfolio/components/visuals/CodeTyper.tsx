import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { cn } from '@/features/portfolio/lib/utils';

interface Snippet {
  file: string;
  lang: 'dart' | 'tsx' | 'python';
  code: string;
}

const SNIPPETS: [Snippet, ...Snippet[]] = [
  {
    file: 'project_card.dart',
    lang: 'dart',
    code: `class ProjectCard extends StatelessWidget {
  const ProjectCard({super.key, required this.project});
  final Project project;

  @override
  Widget build(BuildContext context) {
    return Card(child: Text(project.title));
  }
}`,
  },
  {
    file: 'page.tsx',
    lang: 'tsx',
    code: `export default async function Page() {
  const projects = await getProjects();
  return (
    <Grid>
      {projects.map((p) => <Card key={p.id} {...p} />)}
    </Grid>
  );
}`,
  },
  {
    file: 'main.py',
    lang: 'python',
    code: `@app.get("/api/projects")
async def list_projects(db = Depends(get_db)):
    projects = await repo.all(db)
    return [Project.from_orm(p) for p in projects]`,
  },
];

const KEYWORDS: Record<Snippet['lang'], Set<string>> = {
  dart: new Set(['class', 'extends', 'const', 'required', 'this', 'final', 'return', 'super']),
  tsx: new Set(['export', 'default', 'async', 'function', 'const', 'await', 'return']),
  python: new Set(['async', 'def', 'await', 'return', 'for', 'in']),
};

type Token = { text: string; cls: string };

/** Tiny tokenizer — just enough to colour the hero snippets. */
function tokenize(line: string, lang: Snippet['lang']): Token[] {
  const parts = line.match(/(\s+|"[^"]*"|'[^']*'|@\w+|[A-Za-z_]\w*|\d+|.)/g) ?? [];
  return parts.map((t) => {
    let cls = 'text-fg/80';
    if (/^\s+$/.test(t)) cls = '';
    else if (/^["']/.test(t)) cls = 'text-emerald-300';
    else if (t.startsWith('@')) cls = 'text-amber-300';
    else if (KEYWORDS[lang].has(t)) cls = 'text-violet-soft';
    else if (/^[A-Z]/.test(t)) cls = 'text-sky';
    else if (/^[{}()[\]<>=;,.:/]+$/.test(t) || t === '=>') cls = 'text-muted';
    return { text: t, cls };
  });
}

export function CodeTyper({ className }: { className?: string }) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-10% 0px' });
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const snippet = SNIPPETS[index] ?? SNIPPETS[0];
  const total = snippet.code.length;
  const lines = useMemo(
    () => snippet.code.split('\n').map((l) => tokenize(l, snippet.lang)),
    [snippet],
  );

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      const t = setTimeout(() => {
        setCount(total);
      }, 0);
      const n = setTimeout(() => {
        setIndex((i) => (i + 1) % SNIPPETS.length);
      }, 6000);
      return () => {
        clearTimeout(t);
        clearTimeout(n);
      };
    }
    if (count < total) {
      // type in small bursts so it feels human
      const t = setTimeout(() => {
        setCount((c) => Math.min(total, c + 2));
      }, 26);
      return () => {
        clearTimeout(t);
      };
    }
    const t = setTimeout(() => {
      setCount(0);
      setIndex((i) => (i + 1) % SNIPPETS.length);
    }, 2800);
    return () => {
      clearTimeout(t);
    };
  }, [count, total, inView, reduce]);

  // which part of each line has been "typed" so far
  const typedLines = snippet.code.slice(0, count).split('\n');

  return (
    <div ref={ref} className={cn('flex h-full flex-col', className)}>
      {/* tabs */}
      <div className="flex items-center gap-1 border-b border-line px-3">
        {SNIPPETS.map((s, i) => (
          <span
            key={s.file}
            className={cn(
              'relative px-2.5 py-2 font-mono text-[10.5px] transition-colors',
              i === index ? 'text-fg' : 'text-subtle',
            )}
          >
            {s.file}
            {i === index && (
              <motion.span
                layoutId="code-tab"
                className="absolute inset-x-1 -bottom-px h-px bg-gradient-to-r from-violet to-sky"
              />
            )}
          </span>
        ))}
      </div>
      <div className="relative flex-1 overflow-hidden px-1 py-3 font-mono text-[11px] leading-[1.75] sm:text-[11.5px]">
        <AnimatePresence mode="wait">
          <motion.pre
            key={snippet.file}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="whitespace-pre"
          >
            {typedLines.map((typed, li) => {
              let left = typed.length;
              const isLast = li === typedLines.length - 1;
              return (
                <div key={li} className="flex">
                  <span className="w-8 shrink-0 pr-3 text-right text-subtle/60 select-none">
                    {li + 1}
                  </span>
                  <code>
                    {lines[li]?.map((tok, ti) => {
                      if (left <= 0) return null;
                      const shown = tok.text.slice(0, left);
                      left -= tok.text.length;
                      return (
                        <span key={ti} className={tok.cls}>
                          {shown}
                        </span>
                      );
                    })}
                    {isLast && (
                      <span className="animate-blink ml-px inline-block h-[1.1em] w-[7px] translate-y-[2px] bg-sky/80" />
                    )}
                  </code>
                </div>
              );
            })}
          </motion.pre>
        </AnimatePresence>
      </div>
    </div>
  );
}
