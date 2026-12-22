import { cn } from '@/lib/utils';

export function StarRating({
    value,
    onChange,
    size = 'sm',
}: {
    value: number;
    onChange?: (value: number) => void;
    size?: 'sm' | 'md';
}) {
    const star = size === 'md' ? 'text-xl' : 'text-sm';

    return (
        <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((starValue) => {
                const filled = value >= starValue;
                const content = (
                    <span className={cn(star, filled ? 'text-amber-500' : 'text-stone-300')}>★</span>
                );

                if (!onChange) {
                    return <span key={starValue}>{content}</span>;
                }

                return (
                    <button key={starValue} type="button" className="leading-none" onClick={() => onChange(starValue)}>
                        {content}
                    </button>
                );
            })}
        </span>
    );
}
