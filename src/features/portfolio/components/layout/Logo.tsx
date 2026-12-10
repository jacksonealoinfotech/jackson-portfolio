import { siteConfig } from '@/features/portfolio/config/site';
import { cn } from '@/features/portfolio/lib/utils';

/** Monogram mark — initials inside a bracketed tile. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'relative grid size-9 place-items-center rounded-[10px] border border-line-strong bg-gradient-to-br from-ink-700 to-ink-900 font-mono text-[11px] font-semibold tracking-tight text-fg',
        className,
      )}
    >
      <span className="absolute inset-0 rounded-[10px] bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.45),transparent_60%)]" />
      <span className="relative">{siteConfig.initials}</span>
      <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full border-2 border-ink-950 bg-sky" />
    </span>
  );
}
