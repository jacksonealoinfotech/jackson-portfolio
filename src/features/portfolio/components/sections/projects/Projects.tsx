import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';

import { ProjectsShowcase } from './ProjectsShowcase';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-pad relative overflow-x-clip"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-violet/[0.07] blur-[140px]"
      />
      <div className="container-page relative">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Selected work"
          title={"Things I've *Built*"}
          description="A selection from 11 completed projects — 6 Flutter apps and 5 React & Next.js websites. Each one a different problem, from architecture to the last pixel. Open any project for the full case study."
        />
        <ProjectsShowcase />
      </div>
    </section>
  );
}
