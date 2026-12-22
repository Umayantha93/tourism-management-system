import { cn } from '@/lib/utils';

export function OfferBanner({ label, className }: { label: string; className?: string }) {
    return (
        <p className={cn('bg-red-600 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white', className)}>
            {label}
        </p>
    );
}
