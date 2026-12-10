import { lazy } from 'react';

export const LazyHomePage = lazy(() =>
  import('@/features/portfolio/pages/HomePage').then((m) => ({ default: m.HomePage })),
);

export const LazyProjectPage = lazy(() =>
  import('@/features/portfolio/pages/ProjectPage').then((m) => ({ default: m.ProjectPage })),
);

export const LazyNotFoundPage = lazy(() =>
  import('@/features/portfolio/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
