import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function ImageReel({
    images,
    alt = '',
    className,
    interval = 4200,
    delay = 0,
}: {
    images: string[];
    alt?: string;
    className?: string;
    interval?: number;
    delay?: number;
}) {
    const frames = images.filter((image) => image.length > 0);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (frames.length < 2) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        let timer = 0;
        const start = window.setTimeout(() => {
            setIndex((current) => (current + 1) % frames.length);
            timer = window.setInterval(() => {
                setIndex((current) => (current + 1) % frames.length);
            }, interval);
        }, interval + delay);

        return () => {
            window.clearTimeout(start);
            window.clearInterval(timer);
        };
    }, [delay, frames.length, interval]);

    if (frames.length === 0) {
        return null;
    }

    const current = index % frames.length;

    return (
        <div className={cn('relative overflow-hidden bg-slate-900', className)}>
            {frames.map((src, frame) => (
                <img
                    key={`${src}-${frame}`}
                    src={src}
                    alt={frame === current ? alt : ''}
                    className={cn(
                        'absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000',
                        frame === current ? 'opacity-100' : 'opacity-0',
                    )}
                />
            ))}
        </div>
    );
}
