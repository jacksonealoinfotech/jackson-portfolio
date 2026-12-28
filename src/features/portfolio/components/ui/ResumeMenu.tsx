import { ArrowDownToLine, Eye } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';

import { EASE_OUT } from '@/features/portfolio/lib/motion';
import { cn } from '@/features/portfolio/lib/utils';

interface TriggerProps {
  onClick: () => void;
  expanded: boolean;
  menuId: string;
}

interface Props {
  url: string;
  /** Renders the button that opens the menu */
  trigger: (props: TriggerProps) => ReactNode;
  /** Which edge of the trigger the menu lines up with */
  align?: 'left' | 'right';
  className?: string;
}

/** Click the trigger to choose between viewing the résumé in a new tab or downloading it. */
export function ResumeMenu({ url, trigger, align = 'left', className }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
  };
  const item =
    'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-white/[0.08] focus-visible:bg-white/[0.08] focus-visible:outline-none';

  return (
    <div ref={ref} className={cn('relative inline-flex', className)}>
      {trigger({
        onClick: () => {
          setOpen((o) => !o);
        },
        expanded: open,
        menuId,
      })}

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label="Resume options"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className={cn(
              'glass absolute top-full z-50 mt-2 flex min-w-48 flex-col gap-0.5 rounded-2xl p-1.5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]',
              align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left',
            )}
          >
            <a
              role="menuitem"
              href={url}
              target="_blank"
              rel="noreferrer noopener"
              onClick={close}
              className={item}
              data-cursor="hover"
            >
              <Eye className="size-4 text-muted" />
              View resume
            </a>
            <a
              role="menuitem"
              href={url}
              download
              onClick={close}
              className={item}
              data-cursor="hover"
            >
              <ArrowDownToLine className="size-4 text-muted" />
              Download PDF
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
