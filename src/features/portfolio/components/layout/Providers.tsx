import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { SmoothScroll } from './SmoothScroll';

export function Providers({ children }: { children: ReactNode }) {
  return (
    // reducedMotion="user": transforms are skipped when the OS asks for less motion
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
