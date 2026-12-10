import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, GitPullRequest, Star } from 'lucide-react';

import { Logo } from '@/features/portfolio/components/layout/Logo';
import { GitHubIcon } from '@/features/portfolio/components/ui/Icons';
import { Reveal } from '@/features/portfolio/components/ui/Reveal';
import { SectionHeading } from '@/features/portfolio/components/ui/SectionHeading';
import { siteConfig } from '@/features/portfolio/config/site';
import { contributions, repoHighlights } from '@/features/portfolio/data/content';
import { getGitHubData } from '@/features/portfolio/lib/github';
import { cn } from '@/features/portfolio/lib/utils';

const LEVEL_BG = ['bg-white/[0.04]', 'bg-violet/25', 'bg-violet/45', 'bg-violet/70', 'bg-sky'];

export function GitHub() {
  const { data: live = null } = useQuery({
    queryKey: ['portfolio', 'github'],
    queryFn: getGitHubData,
    staleTime: 60 * 60 * 1000,
    retry: false,
  });
  const repos = live?.repos.length ? live.repos : repoHighlights;
  const username = live?.profile.login ?? siteConfig.github.username;
  const profileUrl = live?.profile.url ?? siteConfig.github.url;

  // language mix of the repos shown (counted, not estimated)
  const langMap = new Map<string, { name: string; color: string; count: number }>();
  for (const r of repos) {
    const cur = langMap.get(r.language) ?? { name: r.language, color: r.languageColor, count: 0 };
    cur.count += 1;
    langMap.set(r.language, cur);
  }
  const languages = [...langMap.values()]
    .sort((a, b) => b.count - a.count)
    .map((l) => ({ ...l, share: Math.round((l.count / repos.length) * 100) }));

  return (
    <section
      id="github"
      aria-labelledby="github-title"
      className="section-pad relative border-t border-line bg-ink-900/30"
    >
      <div className="container-page">
        <SectionHeading
          id="github-title"
          index="08"
          eyebrow="Open source"
          title="Code, Contributions & *Experiments*"
          description="Where the work-in-progress lives: starters, side projects and experiments with new tools."
        />

        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          {/* profile card */}
          <Reveal className="flex flex-col rounded-[1.75rem] border border-line bg-ink-950 p-6 sm:p-7">
            <div className="flex items-center gap-4">
              {live?.profile.avatarUrl ? (
                <img
                  src={live.profile.avatarUrl}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 rounded-2xl border border-line-strong"
                />
              ) : (
                <Logo className="size-14 rounded-2xl text-base" />
              )}
              <div className="min-w-0">
                <p className="truncate font-medium">{live?.profile.name ?? siteConfig.name}</p>
                <p className="truncate font-mono text-sm text-muted">@{username}</p>
              </div>
            </div>
            {live?.profile.bio && (
              <p className="mt-5 text-sm leading-relaxed text-muted">{live.profile.bio}</p>
            )}
            {live && (
              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line p-3">
                  <dt className="text-xs text-muted">Public repos</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight">
                    {live.profile.publicRepos}
                  </dd>
                </div>
                <div className="rounded-xl border border-line p-3">
                  <dt className="text-xs text-muted">Followers</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight">
                    {live.profile.followers}
                  </dd>
                </div>
              </dl>
            )}
            <div className="mt-8">
              <p className="label-mono text-[10px] text-subtle">Languages in these repos</p>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/5">
                {languages.map((l) => (
                  <span
                    key={l.name}
                    style={{ width: `${l.share}%`, background: l.color }}
                    title={`${l.name} ${l.share}%`}
                  />
                ))}
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-fg/85">
                      <span className="size-2 rounded-full" style={{ background: l.color }} />
                      {l.name}
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {l.count} {l.count === 1 ? 'repo' : 'repos'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto pt-8">
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-fg text-sm font-medium text-ink-950 transition-colors hover:bg-white"
                data-cursor="hover"
              >
                <GitHubIcon className="size-4" />
                View GitHub profile
              </a>
            </div>
          </Reveal>

          {/* terminal with repos */}
          <Reveal
            delay={0.1}
            className="min-w-0 overflow-hidden rounded-[1.75rem] border border-line bg-ink-950"
          >
            <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <span className="size-2.5 rounded-full bg-white/15" />
              <p className="ml-3 truncate font-mono text-xs text-muted">
                <span className="text-violet-soft">$</span> gh repo list {username} --limit{' '}
                {repos.length}
              </p>
            </div>
            <ul className="grid gap-px bg-line md:grid-cols-2">
              {repos.map((r) => {
                const Comp = r.href ? 'a' : 'div';
                return (
                  <li key={r.name} className="bg-ink-950">
                    <Comp
                      {...(r.href
                        ? {
                            href: r.href,
                            target: '_blank',
                            rel: 'noreferrer noopener',
                            'data-cursor': 'hover',
                          }
                        : {})}
                      className={cn(
                        'group flex h-full flex-col p-5 sm:p-6',
                        r.href && 'transition-colors hover:bg-ink-900',
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="min-w-0 truncate font-mono text-sm">
                          <span className="text-subtle">~/</span>
                          <span className="text-fg group-hover:text-sky">{r.name}</span>
                        </p>
                        {r.href && (
                          <ArrowUpRight className="size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                        )}
                      </div>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                        {r.description}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-muted">
                        <span className="flex items-center gap-1.5">
                          <span
                            className="size-2 rounded-full"
                            style={{ background: r.languageColor }}
                          />
                          {r.language}
                        </span>
                        {typeof r.stars === 'number' && (
                          <span className="flex items-center gap-1">
                            <Star className="size-3" /> {r.stars}
                          </span>
                        )}
                        {r.topics?.map((t) => (
                          <span key={t} className="text-subtle">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </Comp>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* contribution calendar — only with real data */}
        {live?.calendar && (
          <Reveal className="mt-5 overflow-hidden rounded-[1.75rem] border border-line bg-ink-950 p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium">
                {live.calendar.total.toLocaleString('en-US')} contributions{' '}
                <span className="text-muted">in the last year</span>
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted">
                Less
                {LEVEL_BG.map((c) => (
                  <span key={c} className={cn('size-2.5 rounded-[3px]', c)} />
                ))}
                More
              </div>
            </div>
            <div className="mt-5 overflow-x-auto pb-1" data-lenis-prevent>
              <div className="flex w-max gap-[3px]">
                {live.calendar.weeks.map((w, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {w.map((d) => (
                      <span
                        key={d.date}
                        title={`${d.count} contributions on ${d.date}`}
                        className={cn('size-[11px] rounded-[3px]', LEVEL_BG[d.level])}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* open-source contributions — only when listed */}
        {contributions.length > 0 && (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {contributions.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-full flex-col rounded-2xl border border-line bg-ink-950 p-6 transition-colors hover:border-line-strong"
                >
                  <GitPullRequest className="size-5 text-emerald-400" strokeWidth={1.75} />
                  <p className="mt-4 font-mono text-xs text-muted">{c.repo}</p>
                  <p className="mt-1 font-medium">{c.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
