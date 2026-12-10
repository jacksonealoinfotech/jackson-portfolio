import { ArrowUpRight, Check } from 'lucide-react';

import { GitHubIcon, GooglePlayIcon } from '@/features/portfolio/components/ui/Icons';
import { categoryLabel } from '@/features/portfolio/data/projects';
import { pad } from '@/features/portfolio/lib/utils';
import type { Project } from '@/features/portfolio/types';

import { ProjectPreview } from './ProjectPreview';

/** Case-study body shared by the modal and the /projects/[slug] page. */
export function ProjectDetail({
  project,
  headingId,
  priority,
}: {
  project: Project;
  headingId?: string;
  priority?: boolean;
}) {
  const { github, live, playStore } = project.links;
  const cs = project.caseStudy;
  const caseRows = cs
    ? ([
        ['Challenge', cs.challenge],
        ['Approach', cs.approach],
        ['Outcome', cs.outcome],
      ].filter(([, v]) => Boolean(v)) as [string, string][])
    : [];

  return (
    <article>
      <header className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
        <div>
          <p className="label-mono flex flex-wrap items-center gap-3 text-muted">
            <span style={{ color: project.accent[0] }}>{categoryLabel(project.category)}</span>
            {project.year && (
              <>
                <span className="h-px w-6 bg-line-strong" />
                <span>{project.year}</span>
              </>
            )}
          </p>
          <h2
            id={headingId}
            className="mt-4 text-[clamp(2.1rem,5vw,4.25rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
          >
            {project.title}
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-pretty text-muted">{project.summary}</p>
      </header>

      <div className="mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-line sm:rounded-3xl">
        <ProjectPreview
          project={project}
          priority={priority}
          sizes="(min-width: 1280px) 1100px, 100vw"
        />
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-12">
          <section>
            <h3 className="label-mono text-subtle">Overview</h3>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-fg/90">
              {project.description}
            </p>
          </section>

          <section>
            <h3 className="label-mono text-subtle">Key features</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex gap-3 rounded-xl border border-line bg-ink-900/50 p-4 text-sm leading-relaxed"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0"
                    style={{ color: project.accent[1] }}
                    strokeWidth={2.25}
                  />
                  <span className="text-fg/85">{f}</span>
                </li>
              ))}
            </ul>
          </section>

          {caseRows.length > 0 && (
            <section>
              <h3 className="label-mono text-subtle">Case study</h3>
              <ol className="mt-5 space-y-px overflow-hidden rounded-2xl border border-line bg-line">
                {caseRows.map(([k, v], i) => (
                  <li
                    key={k}
                    className="grid gap-2 bg-ink-950 p-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                  >
                    <span className="font-mono text-xs text-muted">
                      {pad(i + 1)} · {k}
                    </span>
                    <p className="leading-relaxed text-fg/85">{v}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <aside className="space-y-8 lg:border-l lg:border-line lg:pl-10">
          <div>
            <h3 className="label-mono text-subtle">My role</h3>
            <p className="mt-3 leading-relaxed text-fg/90">{project.role}</p>
          </div>
          <div>
            <h3 className="label-mono text-subtle">Technologies</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-fg/85"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          {(github || live || playStore) && (
            <div className="flex flex-wrap gap-3">
              {playStore && (
                <a
                  href={playStore}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink-950 hover:bg-white"
                  data-cursor="hover"
                >
                  <GooglePlayIcon className="size-4" /> Get it on Google Play
                </a>
              )}
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-ink-950 hover:bg-white"
                  data-cursor="hover"
                >
                  Live demo <ArrowUpRight className="size-4" />
                </a>
              )}
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium hover:border-line-strong"
                  data-cursor="hover"
                >
                  <GitHubIcon className="size-4" /> Source code
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
