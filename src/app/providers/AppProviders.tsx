import { type ReactNode } from 'react';

import { QueryProvider } from '@/app/providers/QueryProvider';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';

export interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary>
      <QueryProvider>{children}</QueryProvider>
    </ErrorBoundary>
  );
}
