import { cn } from '@/lib/utils';

export function TornEdge({ className, fill = 'currentColor' }: { className?: string; fill?: string }) {
    return (
        <svg className={cn('block w-full', className)} viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden>
            <path
                fill={fill}
                d="M0 22c46 22 92-10 148 4 58 15 86-18 146-4 62 14 96-16 154-2 60 15 92-18 152-2 58 15 98-16 154 0 58 16 90-18 150-2 58 15 96-14 154 2 54 15 96-16 148 2 40 14 86-8 134 6v30H0Z"
            />
        </svg>
    );
}
