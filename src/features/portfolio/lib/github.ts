import { siteConfig } from '@/features/portfolio/config/site';
import type { RepoHighlight } from '@/features/portfolio/types';

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  url: string;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubData {
  profile: GitHubProfile;
  repos: RepoHighlight[];
  calendar: { total: number; weeks: ContributionDay[][] } | null;
}

/** The parts of the GitHub REST responses used here. */
interface ProfileResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  html_url: string;
}

interface RepoResponse {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Dart: '#00B4AB',
  Python: '#3572A5',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  HTML: '#E34C26',
  CSS: '#563D7C',
};

/** Public repos to leave out of the GitHub section. */
const HIDDEN_REPOS = new Set(['cineflorafilms', 'valentine_portfolio']);

const isConfigured = () =>
  siteConfig.github.live &&
  siteConfig.github.username &&
  siteConfig.github.username !== 'your-username';

/**
 * Fetches public GitHub data from the browser (unauthenticated, cached by React Query).
 * Returns null when live data is disabled or the API fails, so the
 * section falls back to the static content in /data/content.ts.
 */
export async function getGitHubData(): Promise<GitHubData | null> {
  if (!isConfigured()) return null;
  const user = siteConfig.github.username;
  // No token in the browser: a token in client code would be public.
  const headers: HeadersInit = { Accept: 'application/vnd.github+json' };

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, { headers }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers }),
    ]);
    if (!profileRes.ok || !reposRes.ok) return null;

    const p = (await profileRes.json()) as ProfileResponse;
    const raw = (await reposRes.json()) as RepoResponse[];

    const repos: RepoHighlight[] = raw
      .filter((r) => !r.fork && !r.archived && !HIDDEN_REPOS.has(r.name))
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description ?? 'No description yet.',
        language: r.language ?? 'Other',
        languageColor: LANG_COLORS[r.language ?? ''] ?? '#969BA8',
        href: r.html_url,
        stars: r.stargazers_count,
        topics: r.topics?.slice(0, 4),
      }));

    return {
      profile: {
        login: p.login,
        name: p.name,
        avatarUrl: p.avatar_url,
        bio: p.bio,
        publicRepos: p.public_repos,
        followers: p.followers,
        url: p.html_url,
      },
      repos,
      // The contribution calendar needs an authenticated GraphQL call, so it is not available client-side.
      calendar: null,
    };
  } catch {
    return null;
  }
}
