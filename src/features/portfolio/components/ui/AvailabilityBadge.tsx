import { siteConfig } from '@/features/portfolio/config/site';
import { cn } from '@/features/portfolio/lib/utils';

export function AvailabilityBadge({ className }: { className?: string }) {
  const { available, label, unavailableLabel } = siteConfig.availability;
  return (
    <span
      className={cn(
        'glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-2.5 text-xs font-medium text-fg/90',
        className,
      )}
    >
      <span className="relative grid size-4 place-items-center">
        <span
          className={cn(
            'size-2 rounded-full',
            available ? 'animate-pulse-dot bg-emerald-400' : 'bg-amber-400',
          )}
        />
      </span>
      {available ? label : unavailableLabel}
    </span>
  );
}
