import { About } from '@/features/portfolio/components/sections/about/About';
import { AIWorkflow } from '@/features/portfolio/components/sections/ai/AIWorkflow';
import { Contact } from '@/features/portfolio/components/sections/contact/Contact';
import { Experience } from '@/features/portfolio/components/sections/experience/Experience';
import { GitHub } from '@/features/portfolio/components/sections/github/GitHub';
import { Hero } from '@/features/portfolio/components/sections/hero/Hero';
import { Projects } from '@/features/portfolio/components/sections/projects/Projects';
import { Services } from '@/features/portfolio/components/sections/services/Services';
import { Skills } from '@/features/portfolio/components/sections/skills/Skills';
import { Testimonials } from '@/features/portfolio/components/sections/testimonials/Testimonials';
import { Workflow } from '@/features/portfolio/components/sections/workflow/Workflow';
import { siteConfig } from '@/features/portfolio/config/site';

/** Section order lives here; content lives in ../config and ../data. */
export function HomePage() {
  return (
    <>
      <title>{`${siteConfig.name} — ${siteConfig.role}`}</title>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Workflow />
      <AIWorkflow />
      <GitHub />
      <Testimonials />
      <Contact />
    </>
  );
}
