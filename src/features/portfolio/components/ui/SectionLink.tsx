import type { MouseEvent, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { useSmoothScroll } from '../layout/SmoothScroll';

interface Props {
  to: string; // section id
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/** Smooth-scrolls to a section on the home page; links to "/#id" elsewhere. */
export function SectionLink({ to, children, className, ariaLabel }: Props) {
  const onHome = useLocation().pathname === '/';
  const { scrollTo } = useSmoothScroll();

  const onClick = (e: MouseEvent) => {
    if (!onHome) return;
    e.preventDefault();
    scrollTo(to);
  };

  return (
    <Link
      to={onHome ? `#${to}` : `/#${to}`}
      onClick={onClick}
      className={className}
      aria-label={ariaLabel}
      data-cursor="hover"
    >
      {children}
    </Link>
  );
}
