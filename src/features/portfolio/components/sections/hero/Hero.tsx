import { ArrowDownRight, ChevronDown, MapPin } from 'lucide-react';

import { AvailabilityBadge } from '@/features/portfolio/components/ui/AvailabilityBadge';
import { SocialIcon } from '@/features/portfolio/components/ui/Icons';
import { MagneticButton } from '@/features/portfolio/components/ui/MagneticButton';
import { ResumeMenu } from '@/features/portfolio/components/ui/ResumeMenu';
import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SplitText } from '@/features/portfolio/components/ui/SplitText';
import { HeroVisual } from '@/features/portfolio/components/visuals/HeroVisual';
import { ParticleField } from '@/features/portfolio/components/visuals/ParticleField';
import { Spotlight } from '@/features/portfolio/components/visuals/Spotlight';
import { siteConfig, socialLinks } from '@/features/portfolio/config/site';
import { useIntro } from '@/features/portfolio/lib/intro';

import { NameReveal } from './NameReveal';
import { ScrollCue } from './ScrollCue';

export function Hero() {
  // remount the entrance once the preloader lifts, so it plays in view
  const introDone = useIntro((s) => s.done);
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-28 lg:min-h-[100svh]"
    >
      {/* background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,#000_20%,transparent_75%)]" />
        <div className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-violet/20 blur-[140px]" />
        <div className="absolute top-[40%] left-[-15%] h-[28rem] w-[28rem] rounded-full bg-sky/10 blur-[140px]" />
        <ParticleField className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,#000_35%,transparent_80%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>
      <Spotlight className="-z-10" />

      <div
        key={introDone ? 'ready' : 'waiting'}
        className="container-page grid items-center gap-14 pb-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10 lg:pb-16"
      >
        <div className="min-w-0">
          <Reveal y={10} className="mb-7 flex flex-wrap items-center gap-3">
            <AvailabilityBadge />
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="size-3.5" strokeWidth={1.75} />
              {siteConfig.location}
            </span>
          </Reveal>

          <h1 className="text-[clamp(4.25rem,19vw,8.75rem)] leading-[0.86] font-semibold tracking-[-0.06em] break-words">
            <span className="sr-only">
              {siteConfig.name} — {siteConfig.role}
            </span>
            <NameReveal first={siteConfig.firstName} last={siteConfig.lastName} />
          </h1>

          <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-10">
            <Reveal
              delay={0.7}
              y={12}
              className="label-mono flex shrink-0 items-center gap-3 pt-2 text-muted"
            >
              <span className="h-px w-8 bg-violet" />
              {siteConfig.role}
            </Reveal>
            <div className="max-w-xl">
              <SplitText
                as="p"
                immediate
                delay={0.75}
                stagger={0.035}
                text="Building Digital Experiences That *Make* *an* *Impact.*"
                className="text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.12] font-medium tracking-[-0.03em] text-balance text-fg"
                emphasisClassName="font-serif italic font-normal tracking-normal text-violet-soft"
              />
              <Reveal delay={1.05} y={14}>
                <p className="mt-4 text-base leading-relaxed text-pretty text-muted">
                  {siteConfig.intro}
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={1.2} y={14} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects">
              Explore My Work
              <ArrowDownRight className="size-4 transition-transform duration-500 group-hover/btn:rotate-[-45deg]" />
            </MagneticButton>
            {siteConfig.resumeUrl && (
              <ResumeMenu
                url={siteConfig.resumeUrl}
                trigger={({ onClick, expanded, menuId }) => (
                  <MagneticButton
                    onClick={onClick}
                    ariaExpanded={expanded}
                    ariaControls={menuId}
                    variant="secondary"
                  >
                    Resume
                    <ChevronDown
                      className={`size-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                    />
                  </MagneticButton>
                )}
              />
            )}
            <ul className="ml-1 flex items-center gap-1" aria-label="Social links">
              {socialLinks.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target={s.key === 'email' ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="grid size-12 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-white/5 hover:text-fg"
                  >
                    <SocialIcon name={s.key} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="min-w-0">
          <HeroVisual />
        </div>
      </div>

      {/* bottom strip: scroll cue + alt headline marquee */}
      <div className="relative border-y border-line bg-ink-950/60 backdrop-blur-sm">
        <div className="flex items-stretch">
          <ScrollCue />
          <div className="mask-fade-x relative flex-1 overflow-hidden py-4" aria-hidden>
            <div className="animate-marquee flex w-max gap-10 pr-10 whitespace-nowrap motion-reduce:animate-none">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className="flex items-center gap-10 text-xl tracking-[-0.03em] text-fg/80 sm:text-2xl"
                >
                  <span>{siteConfig.altHeadline[0]}</span>
                  <span className="text-violet-soft">✦</span>
                  <span className="font-serif text-fg italic">{siteConfig.altHeadline[1]}</span>
                  <span className="text-sky">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
