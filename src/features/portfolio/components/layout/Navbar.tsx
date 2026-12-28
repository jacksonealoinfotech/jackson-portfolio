import { ArrowDownToLine, ChevronDown, Eye } from 'lucide-react';
import { AnimatePresence, motion, stagger, useMotionValueEvent, useScroll } from 'motion/react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { navItems } from '@/features/portfolio/config/navigation';
import { siteConfig, socialLinks } from '@/features/portfolio/config/site';
import { useActiveSection } from '@/features/portfolio/hooks/useActiveSection';
import { EASE_IN_OUT, EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn, pad } from '@/features/portfolio/lib/utils';

import { SocialIcon } from '../ui/Icons';
import { ResumeMenu } from '../ui/ResumeMenu';
import { Logo } from './Logo';
import { useSmoothScroll } from './SmoothScroll';

export function Navbar() {
  const pathname = useLocation().pathname;
  const onHome = pathname === '/';
  const active = useActiveSection(onHome ? navItems.map((n) => n.id) : []);
  const { scrollTo, setLocked } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, 'change', (v) => {
    setScrolled(v > 24);
  });

  // lock page + close on Escape while the mobile menu is open
  useEffect(() => {
    setLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [open, setLocked]);

  // close the menu if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (mql.matches) setOpen(false);
    };
    mql.addEventListener('change', onChange);
    return () => {
      mql.removeEventListener('change', onChange);
    };
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    if (!onHome) return; // let <Link to="/#id"> navigate normally
    e.preventDefault();
    setOpen(false);
    // wait one frame so the lock is released before scrolling
    requestAnimationFrame(() => {
      scrollTo(id);
    });
  };

  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-fg px-4 py-2 text-sm font-medium text-ink-950 transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border px-2 pl-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
            scrolled || open
              ? 'border-line bg-ink-900/70 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
              : 'border-transparent bg-transparent',
          )}
        >
          <Link
            to={onHome ? '#home' : '/'}
            onClick={go('home')}
            className="relative z-10 flex items-center gap-2.5 rounded-full"
            aria-label={`${siteConfig.name} — home`}
            data-cursor="hover"
          >
            <Logo />
            <span className="hidden text-sm font-medium tracking-tight sm:inline">
              {siteConfig.name}
            </span>
          </Link>

          {/* desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = onHome && active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={hrefFor(item.id)}
                    onClick={go(item.id)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-300',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                    data-cursor="hover"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-white/[0.06]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {siteConfig.resumeUrl && (
              <ResumeMenu
                url={siteConfig.resumeUrl}
                align="right"
                className="hidden sm:inline-flex"
                trigger={({ onClick, expanded, menuId }) => (
                  <button
                    type="button"
                    onClick={onClick}
                    aria-haspopup="menu"
                    aria-expanded={expanded}
                    aria-controls={expanded ? menuId : undefined}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-[13px] font-medium text-ink-950 transition-colors hover:bg-white"
                    data-cursor="hover"
                  >
                    Resume
                    <ChevronDown
                      className={cn(
                        'size-3.5 transition-transform duration-300',
                        expanded && 'rotate-180',
                      )}
                      strokeWidth={2}
                    />
                  </button>
                )}
              />
            )}

            {/* mobile toggle */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => {
                setOpen((o) => !o);
              }}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative z-[60] grid size-11 place-items-center rounded-full border border-line bg-ink-800/80 lg:hidden"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-[18px]">
                <motion.span
                  className="absolute left-0 h-[1.5px] w-full rounded bg-fg"
                  animate={open ? { top: '50%', rotate: 45 } : { top: '0%', rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE_IN_OUT }}
                />
                <motion.span
                  className="absolute left-0 h-[1.5px] w-full rounded bg-fg"
                  animate={open ? { top: '50%', rotate: -45 } : { top: '100%', rotate: 0 }}
                  transition={{ duration: 0.4, ease: EASE_IN_OUT }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- animated panel with its own open/close handling
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-950 px-6 pt-28 pb-10 lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 44px)' }}
            transition={{ duration: 0.75, ease: EASE_IN_OUT }}
            data-lenis-prevent
          >
            <div
              aria-hidden
              className="bg-grid mask-radial pointer-events-none absolute inset-0 opacity-60"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full bg-violet/25 blur-[100px]"
            />
            <motion.ul
              className="relative flex flex-col"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { delayChildren: stagger(0.05, { startDelay: 0.2 }) } },
              }}
            >
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  className="overflow-hidden border-b border-line"
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
                  }}
                >
                  <Link
                    to={hrefFor(item.id)}
                    onClick={go(item.id)}
                    className="flex items-baseline gap-4 py-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl"
                  >
                    <span className="label-mono w-6 text-violet-soft">{pad(i + 1)}</span>
                    <span className={cn(onHome && active === item.id ? 'text-fg' : 'text-fg/70')}>
                      {item.label}
                    </span>
                    {onHome && active === item.id && (
                      <span
                        className="ml-auto size-2 self-center rounded-full bg-sky"
                        aria-hidden
                      />
                    )}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="relative mt-auto flex flex-col gap-6 pt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.6 } }}
            >
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target={s.key === 'email' ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="grid size-12 place-items-center rounded-full border border-line text-muted hover:text-fg"
                  >
                    <SocialIcon name={s.key} className="size-[18px]" />
                  </a>
                ))}
              </div>
              {siteConfig.resumeUrl && (
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line text-sm font-medium text-fg"
                  >
                    <Eye className="size-4" /> View Resume
                  </a>
                  <a
                    href={siteConfig.resumeUrl}
                    download
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-fg text-sm font-medium text-ink-950"
                  >
                    <ArrowDownToLine className="size-4" /> Download
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
