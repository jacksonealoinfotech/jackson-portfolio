import { Suspense } from 'react';
import { createBrowserRouter, type RouteObject, RouterProvider } from 'react-router-dom';

import { LazyHomePage, LazyNotFoundPage, LazyProjectPage } from '@/app/router/routes';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { PortfolioLayout } from '@/features/portfolio/components/layout/PortfolioLayout';

function withRouteBoundary(element: React.ReactNode) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div className="min-h-dvh bg-ink-950" aria-busy="true" />}>
        {element}
      </Suspense>
    </ErrorBoundary>
  );
}

const appRoutes: RouteObject[] = [
  {
    element: <PortfolioLayout />,
    children: [
      { path: '/', element: withRouteBoundary(<LazyHomePage />) },
      { path: '/projects/:slug', element: withRouteBoundary(<LazyProjectPage />) },
      { path: '*', element: withRouteBoundary(<LazyNotFoundPage />) },
    ],
  },
];

const router = createBrowserRouter(appRoutes);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
