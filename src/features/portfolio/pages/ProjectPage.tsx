import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

import { ProjectDetail } from '@/features/portfolio/components/project/ProjectDetail';
import { siteConfig } from '@/features/portfolio/config/site';
import { getProject, projects } from '@/features/portfolio/data/projects';

import { NotFoundPage } from './NotFoundPage';

/** Dedicated, shareable case-study page (the project modal links here). */
export function ProjectPage() {
  const { slug = '' } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFoundPage />;

  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  return (
    <div className="relative">
      <title>{`${project.title} · ${siteConfig.name}`}</title>
      <meta name="description" content={project.summary} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[40rem]"
        style={{
          background: `radial-gradient(60% 50% at 70% 0%, color-mix(in srgb, ${project.accent[0]} 22%, transparent), transparent 70%)`,
        }}
      />
      <div className="container-page relative pt-32 pb-24 sm:pt-36">
        <Link
          to="/#projects"
          className="mb-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          data-cursor="hover"
        >
          <ArrowLeft className="size-4" /> All projects
        </Link>
        <ProjectDetail project={project} priority />

        {next && next.slug !== project.slug && (
          <Link
            to={`/projects/${next.slug}`}
            className="group mt-24 flex items-end justify-between gap-6 border-t border-line pt-10"
            data-cursor="hover"
          >
            <div>
              <p className="label-mono text-subtle">Next project</p>
              <p className="mt-3 text-[clamp(1.75rem,5vw,4rem)] leading-none font-semibold tracking-[-0.045em] transition-colors group-hover:text-violet-soft">
                {next.title}
              </p>
            </div>
            <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:bg-fg group-hover:text-ink-950">
              <ArrowRight className="size-5" />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}
