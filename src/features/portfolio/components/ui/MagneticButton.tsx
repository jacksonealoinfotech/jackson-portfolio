import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { type MouseEvent, type ReactNode, useRef } from 'react';
import { Link } from 'react-router-dom';

import { usePrefersReducedMotion } from '@/features/portfolio/hooks/useMediaQuery';
import { cn } from '@/features/portfolio/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark';

const variants: Record<Variant, string> = {
  primary:
    'bg-fg text-ink-950 hover:bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-6px_rgba(139,92,246,0.55)]',
  secondary: 'glass text-fg hover:border-line-strong hover:bg-ink-700/70',
  ghost: 'text-muted hover:text-fg',
  dark: 'bg-paper-ink text-paper hover:bg-black',
};

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  /** strength of the magnetic pull in px */
  strength?: number;
  type?: 'button' | 'submit';
  disabled?: boolean;
  download?: boolean;
  external?: boolean;
  ariaLabel?: string;
  /** For buttons that open a menu */
  ariaExpanded?: boolean;
  ariaControls?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  strength = 14,
  type = 'button',
  disabled,
  download,
  external,
  ariaLabel,
  ariaExpanded,
  ariaControls,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  // label travels a little further than the button → subtle parallax
  const tx = useTransform(sx, (v) => v * 0.45);
  const ty = useTransform(sy, (v) => v * 0.45);

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * strength * 2);
    y.set(((e.clientY - r.top) / r.height - 0.5) * strength * 2);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const classes = cn(
    'group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-sm font-medium tracking-tight transition-colors duration-300 disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    className,
  );

  const inner = (
    <motion.span
      style={{ x: tx, y: ty }}
      className="relative z-10 inline-flex items-center gap-2.5"
    >
      {children}
    </motion.span>
  );

  let el: ReactNode;
  if (href) {
    const isHash = href.startsWith('#');
    el =
      external || download || href.startsWith('mailto:') || isHash ? (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          aria-label={ariaLabel}
          download={download || undefined}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer noopener' : undefined}
          data-cursor="hover"
        >
          {inner}
        </a>
      ) : (
        <Link
          to={href}
          className={classes}
          onClick={onClick}
          aria-label={ariaLabel}
          data-cursor="hover"
        >
          {inner}
        </Link>
      );
  } else {
    el = (
      <button
        type={type}
        onClick={onClick}
        className={classes}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-haspopup={ariaExpanded === undefined ? undefined : 'menu'}
        aria-expanded={ariaExpanded}
        aria-controls={ariaExpanded ? ariaControls : undefined}
        data-cursor="hover"
      >
        {inner}
      </button>
    );
  }

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      className="relative inline-flex"
    >
      {el}
    </motion.span>
  );
}
