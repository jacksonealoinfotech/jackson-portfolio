import { navItems } from '@/features/portfolio/config/navigation';
import { siteConfig, socialLinks } from '@/features/portfolio/config/site';

import { SocialIcon } from '../ui/Icons';
import { SectionLink } from '../ui/SectionLink';
import { BackToTop } from './BackToTop';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-950">
      {/* subtle animated background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:linear-gradient(to_top,#000,transparent_70%)]" />
        <div className="animate-aurora absolute -bottom-40 left-1/4 h-80 w-[60%] rounded-full bg-violet/15 blur-[120px]" />
        <div className="animate-aurora absolute -bottom-48 right-0 h-72 w-[40%] rounded-full bg-sky/10 blur-[120px] [animation-delay:-6s]" />
      </div>

      <div className="container-page relative pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-medium tracking-tight">{siteConfig.name}</span>
            </div>
            <p className="mt-5 text-pretty text-muted">{siteConfig.tagline}</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-block border-b border-line-strong pb-1 text-lg tracking-tight transition-colors hover:border-sky hover:text-sky"
              data-cursor="hover"
            >
              {siteConfig.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="label-mono mb-5 text-subtle">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <SectionLink to={n.id} className="text-muted transition-colors hover:text-fg">
                    {n.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-mono mb-5 text-subtle">Elsewhere</p>
            <ul className="space-y-3 text-sm">
              {socialLinks.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target={s.key === 'email' ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2.5 text-muted transition-colors hover:text-fg"
                    data-cursor="hover"
                  >
                    <SocialIcon name={s.key} className="size-4" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-end">
            <BackToTop />
          </div>
        </div>

        {/* oversized wordmark */}
        <p
          aria-hidden
          className="text-outline mt-20 text-center text-[clamp(3.5rem,15.5vw,15rem)] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
        >
          {siteConfig.firstName}
          <span className="font-serif font-normal italic tracking-[-0.02em]">
            {siteConfig.lastName}
          </span>
        </p>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono">Designed & built with React, Vite, Tailwind CSS & Motion.</p>
        </div>
      </div>
    </footer>
  );
}
