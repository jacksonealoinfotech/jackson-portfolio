import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { type MouseEvent, type PointerEvent, useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { ProjectModal } from '@/features/portfolio/components/project/ProjectModal';
import { ProjectPreview } from '@/features/portfolio/components/project/ProjectPreview';
import { GitHubIcon, GooglePlayIcon } from '@/features/portfolio/components/ui/Icons';
import { categoryLabel, projectCategories, projects } from '@/features/portfolio/data/projects';
import { usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn, pad } from '@/features/portfolio/lib/utils';
import type { Project, ProjectCategory } from '@/features/portfolio/types';

type Filter = 'all' | ProjectCategory;

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<Filter>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // only show categories that actually have projects
  const filters = useMemo(() => {
    const used = projectCategories.filter((c) => projects.some((p) => p.category === c.id));
    return [{ id: 'all' as const, label: 'All Work', count: projects.length }].concat(
      used.map((c) => ({
        ...c,
        id: c.id as never,
        count: projects.filter((p) => p.category === c.id).length,
      })),
    );
  }, []);

  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const open = projects.find((p) => p.slug === openSlug) ?? null;
  const close = useCallback(() => {
    setOpenSlug(null);
  }, []);

  return (
    <>
      {/* filters */}
      <div className="mt-14 -mx-[clamp(1.25rem,4vw,3rem)] overflow-x-auto px-[clamp(1.25rem,4vw,3rem)] [scrollbar-width:none]">
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex w-max gap-1 rounded-full border border-line bg-ink-900/60 p-1"
        >
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={active}
                aria-controls="project-list"
                type="button"
                onClick={() => {
                  setFilter(f.id);
                }}
                className={cn(
                  'relative flex h-10 items-center gap-2 rounded-full px-4 text-sm whitespace-nowrap transition-colors duration-300',
                  active ? 'text-ink-950' : 'text-muted hover:text-fg',
                )}
                data-cursor="hover"
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{f.label}</span>
                <span
                  className={cn(
                    'relative font-mono text-[10px]',
                    active ? 'text-ink-950/60' : 'text-subtle',
                  )}
                >
                  {pad(f.count)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* list */}
      <motion.ul
        id="project-list"
        layout
        className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-y-20"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              index={i}
              total={list.length}
              onOpen={setOpenSlug}
            />
          ))}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal project={open} onClose={close} />
    </>
  );
}

/** Editorial rhythm: first card full width, then alternating 7/5 and 5/7 splits. */
function spanFor(index: number, total: number) {
  if (index === 0) return 'lg:col-span-12';
  const k = index - 1;
  const restCount = total - 1;
  if (restCount % 2 === 1 && k === restCount - 1) return 'lg:col-span-12';
  const pair = Math.floor(k / 2);
  const wide = pair % 2 === 0 ? k % 2 === 0 : k % 2 === 1;
  return cn(wide ? 'lg:col-span-7' : 'lg:col-span-5', !wide && 'lg:mt-24');
}

function ProjectCard({
  project,
  index,
  total,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  onOpen: (slug: string) => void;
}) {
  const hero = index === 0;
  const reduce = usePrefersReducedMotion();
  const cardRef = useRef<HTMLAnchorElement>(null);
  // screenshot drifts against the scroll for a sense of depth
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '6%']);

  // 3D tilt + glare that follows the mouse (desktop only)
  const onTilt = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };
  const resetTilt = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  const onClick = (e: MouseEvent) => {
    // let cmd/ctrl/middle-click open the full page in a new tab
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onOpen(project.slug);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      className={cn('min-w-0', spanFor(index, total))}
    >
      <article
        className={cn('group relative', hero && 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-8')}
      >
        <Link
          ref={cardRef}
          to={`/projects/${project.slug}`}
          onClick={onClick}
          onPointerMove={onTilt}
          onPointerLeave={resetTilt}
          style={{
            transform: 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
            transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          aria-label={`Open case study: ${project.title}`}
          data-cursor="view"
          className={cn(
            'border-sweep relative block overflow-hidden rounded-3xl border border-line',
            hero ? 'aspect-[16/10] lg:col-span-8 lg:aspect-[16/9.5]' : 'aspect-[16/11]',
          )}
        >
          <motion.div className="absolute inset-x-0 -inset-y-[7%]" style={{ y: parallaxY }}>
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]">
              <ProjectPreview
                project={project}
                priority={hero}
                sizes={hero ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
              />
            </div>
          </motion.div>
          {/* moving glare */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,0.45), transparent 45%)',
            }}
          />
          {/* hover veil + tech reveal */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
          <ul className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5 sm:inset-x-5 sm:bottom-5">
            {project.tech.slice(0, 5).map((t, ti) => (
              <li
                key={t}
                className="glass translate-y-0 rounded-full px-2.5 py-1 font-mono text-[10.5px] text-fg/90 opacity-100 transition-all duration-500 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
                style={{ transitionDelay: `${ti * 45}ms` }}
              >
                {t}
              </li>
            ))}
          </ul>
          <span className="absolute top-4 left-4 font-mono text-[11px] text-fg/70 sm:top-5 sm:left-5">
            {pad(index + 1)} / {pad(total)}
          </span>
        </Link>

        <div className={cn('mt-6', hero && 'lg:col-span-4 lg:mt-0 lg:pb-2')}>
          <div className="flex items-center justify-between gap-4">
            <p className="label-mono text-[11px]" style={{ color: project.accent[0] }}>
              {categoryLabel(project.category)}
            </p>
            <div className="flex items-center gap-1">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.title} on GitHub`}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  <GitHubIcon className="size-4" />
                </a>
              )}
              {project.links.playStore && (
                <a
                  href={project.links.playStore}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.title} on Google Play`}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  <GooglePlayIcon className="size-4" />
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.title} live demo`}
                  className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-fg"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
          </div>

          <h3
            className={cn(
              'mt-3 font-semibold tracking-[-0.035em]',
              hero ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl',
            )}
          >
            <Link
              to={`/projects/${project.slug}`}
              onClick={onClick}
              className="relative inline-block"
              data-cursor="hover"
            >
              <span className="relative inline-block overflow-hidden align-bottom">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                  {project.title}
                </span>
                <span
                  aria-hidden
                  className="absolute inset-0 block translate-y-full font-serif font-normal tracking-[-0.01em] italic transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                >
                  {project.title}
                </span>
              </span>
            </Link>
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-pretty text-muted">{project.summary}</p>

          <button
            type="button"
            onClick={() => {
              onOpen(project.slug);
            }}
            className="mt-6 inline-flex items-center gap-3 text-sm font-medium"
            data-cursor="hover"
          >
            <span className="relative">
              View Case Study
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-30 bg-fg/50 transition-transform duration-500 group-hover:scale-x-100" />
            </span>
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-full border border-line-strong transition-colors duration-500 group-hover:border-transparent group-hover:bg-fg group-hover:text-ink-950">
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-5 group-hover:-translate-y-5" />
              <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
            </span>
          </button>
        </div>
      </article>
    </motion.li>
  );
}
