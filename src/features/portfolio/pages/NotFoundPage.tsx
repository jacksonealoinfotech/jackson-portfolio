import { Link } from 'react-router-dom';

import { siteConfig } from '@/features/portfolio/config/site';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[80vh] flex-col items-start justify-center pt-28">
      <title>{`Page not found · ${siteConfig.name}`}</title>
      <p className="label-mono text-violet-soft">Error 404</p>
      <h1 className="mt-4 text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-semibold tracking-[-0.05em]">
        Lost in <span className="font-serif font-normal tracking-normal italic">the stack.</span>
      </h1>
      <p className="mt-6 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-fg px-6 text-sm font-medium text-ink-950 hover:bg-white"
      >
        Back to home
      </Link>
    </div>
  );
}
