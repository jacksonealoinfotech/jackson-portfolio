import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { useSmoothScroll } from '@/features/portfolio/components/layout/SmoothScroll';
import { EASE_OUT } from '@/features/portfolio/lib/motion';
import type { Project } from '@/features/portfolio/types';

import { ProjectDetail } from './ProjectDetail';

/** Immersive case-study sheet. Focus is trapped and restored on close. */
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const { setLocked } = useSmoothScroll();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    setLocked(true);
    // focus after the enter animation starts
    const t = setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      setLocked(false);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [project, onClose, setLocked]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-stretch"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
        >
          <button
            type="button"
            aria-label="Close case study"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
          />
          <motion.div
            ref={panelRef}
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- animated panel with its own focus handling
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="relative mt-10 h-[calc(100dvh-2.5rem)] w-full max-w-6xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-b-0 border-line-strong bg-ink-950 shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.8)] sm:mt-6 sm:h-[calc(100dvh-1.5rem)]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-ink-950/85 px-5 py-3 backdrop-blur-xl sm:px-8">
              <span className="label-mono truncate text-muted">Case study</span>
              <div className="flex items-center gap-2">
                <Link
                  to={`/projects/${project.slug}`}
                  className="hidden h-10 items-center gap-1.5 rounded-full border border-line px-4 text-xs font-medium text-muted transition-colors hover:text-fg sm:inline-flex"
                  data-cursor="hover"
                >
                  Open full page <ArrowUpRight className="size-3.5" />
                </Link>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="grid size-10 place-items-center rounded-full border border-line bg-ink-800 transition-colors hover:bg-ink-700"
                  data-cursor="hover"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <motion.div
              className="px-5 pt-10 pb-20 sm:px-10 lg:px-14"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE_OUT }}
            >
              <ProjectDetail project={project} headingId="project-modal-title" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
