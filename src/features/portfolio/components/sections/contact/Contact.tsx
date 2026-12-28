import { ArrowUpRight, Clock, MapPin } from 'lucide-react';

import { AvailabilityBadge } from '@/features/portfolio/components/ui/AvailabilityBadge';
import { SocialIcon, WhatsAppIcon } from '@/features/portfolio/components/ui/Icons';
import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SplitText } from '@/features/portfolio/components/ui/SplitText';
import { Spotlight } from '@/features/portfolio/components/visuals/Spotlight';
import { siteConfig, socialLinks } from '@/features/portfolio/config/site';
import { testimonials } from '@/features/portfolio/data/content';

import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-line"
    >
      {/* animated background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="animate-aurora absolute -top-1/3 left-[-10%] h-[44rem] w-[44rem] rounded-full bg-violet/25 blur-[140px]" />
        <div className="animate-aurora absolute right-[-15%] bottom-[-20%] h-[40rem] w-[40rem] rounded-full bg-sky/15 blur-[140px] [animation-delay:-9s]" />
        <div className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_70%)]" />
      </div>
      <Spotlight className="-z-10" />

      <div className="container-page section-pad">
        <Reveal y={12} className="mb-8 flex flex-wrap items-center gap-4">
          <span className="label-mono flex items-center gap-3 text-muted">
            <span className="text-violet-soft">{testimonials.length > 0 ? '10' : '09'}</span>
            <span className="h-px w-10 bg-line-strong" />
            Contact
          </span>
          <AvailabilityBadge />
        </Reveal>

        <SplitText
          id="contact-title"
          text={"Have an Idea? Let's Build\n*Something Great.*"}
          stagger={0.05}
          className="max-w-6xl text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-balance"
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="flex flex-col">
            <Reveal>
              <p className="max-w-md text-lg leading-relaxed text-pretty text-muted">
                I&apos;m always interested in exploring new ideas, collaborating on meaningful
                projects, and building products that solve real problems.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex max-w-full items-center gap-3 text-[clamp(1.25rem,2.6vw,2rem)] font-medium tracking-[-0.03em]"
                data-cursor="hover"
              >
                <span className="truncate border-b border-line-strong pb-1 transition-colors group-hover:border-sky">
                  {siteConfig.email}
                </span>
                <ArrowUpRight className="size-6 shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Reveal>

            <Reveal delay={0.12} className="mt-6">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-14 items-center gap-3 rounded-full bg-[#25D366] px-7 text-sm font-semibold text-ink-950 transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                data-cursor="hover"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
                <span className="font-normal opacity-80">{siteConfig.phone}</span>
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="flex items-center gap-3 bg-ink-950/90 p-4">
                  <MapPin className="size-4 text-muted" strokeWidth={1.75} />
                  <div>
                    <dt className="text-xs text-subtle">Location</dt>
                    <dd className="text-sm">{siteConfig.location}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-ink-950/90 p-4">
                  <Clock className="size-4 text-muted" strokeWidth={1.75} />
                  <div>
                    <dt className="text-xs text-subtle">Timezone</dt>
                    <dd className="text-sm">{siteConfig.timezone}</dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.2} className="mt-6">
              <ul className="flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target={s.key === 'email' ? undefined : '_blank'}
                      rel="noreferrer noopener"
                      className="glass inline-flex h-12 items-center gap-2.5 rounded-full px-5 text-sm transition-colors hover:border-line-strong"
                      data-cursor="hover"
                    >
                      <SocialIcon name={s.key} className="size-4" />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="glass rounded-[2rem] p-5 sm:p-8">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
