import { useEffect, useState } from 'react';
import { ImageReel } from '@/components/ImageReel';
import { TornEdge } from '@/components/TornEdge';
import { cn } from '@/lib/utils';

export interface HeroSlide {
    images: string[];
    eyebrow: string;
    title: string;
    text: string;
}

export function cycleImages(images: string[], by: number): string[] {
    if (images.length === 0) {
        return images;
    }

    const shift = by % images.length;

    return [...images.slice(shift), ...images.slice(0, shift)];
}

export function PageHero({
    image = '',
    eyebrow = '',
    title = '',
    text = '',
    frame = 'banner',
    size = 'regular',
    slides,
}: {
    image?: string;
    eyebrow?: string;
    title?: string;
    text?: string;
    frame?: 'banner' | 'wide';
    size?: 'regular' | 'slim';
    slides?: HeroSlide[];
}) {
    const deck: HeroSlide[] = slides && slides.length > 0 ? slides : [{ images: image ? [image] : [], eyebrow, title, text }];
    const [index, setIndex] = useState(0);
    const [tick, setTick] = useState(0);
    const wide = frame === 'wide';
    const slim = size === 'slim';
    const height = wide ? '' : slim ? 'min-h-[320px] sm:min-h-[360px]' : 'min-h-[460px] sm:min-h-[520px]';
    const slide = deck[index % deck.length] ?? deck[0];

    useEffect(() => {
        if (deck.length < 2) {
            return;
        }

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const timer = window.setInterval(() => {
            setIndex((current) => (current + 1) % deck.length);
        }, 6000);

        return () => window.clearInterval(timer);
    }, [deck.length, tick]);

    if (!slide) {
        return null;
    }

    return (
        <section className={cn('relative isolate overflow-hidden bg-sky-800', wide ? 'aspect-[16/9] w-full' : height)}>
            <ImageReel key={`${index}-${slide.title}`} images={slide.images} className="absolute inset-0 h-full w-full" interval={3200} />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-950/70 via-sky-900/35 to-sky-800/10" />
            <div className={cn('relative z-10 mx-auto flex max-w-6xl items-end px-4', wide ? 'h-full py-12 sm:py-16' : cn(height, 'py-12 sm:py-16'))}>
                <div className="max-w-xl space-y-3 pb-8 text-white">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-100">{slide.eyebrow}</p>
                    <h1 className={cn('font-display tracking-tight', slim ? 'text-4xl sm:text-5xl' : 'text-5xl sm:text-6xl')}>{slide.title}</h1>
                    <p className="text-base leading-7 text-slate-100">{slide.text}</p>
                    {deck.length > 1 ? (
                        <div className="flex items-center gap-2 pt-2">
                            {deck.map((item, dot) => {
                                const selected = dot === index % deck.length;

                                return (
                                    <button
                                        key={`${item.title}-${dot}`}
                                        type="button"
                                        aria-label={item.title}
                                        aria-pressed={selected}
                                        onClick={() => {
                                            setIndex(dot);
                                            setTick((value) => value + 1);
                                        }}
                                        className={cn('h-2.5 rounded-full transition-all', selected ? 'w-8 bg-white' : 'w-2.5 bg-white/50 hover:bg-white')}
                                    />
                                );
                            })}
                        </div>
                    ) : null}
                </div>
            </div>
            <TornEdge className="absolute inset-x-0 bottom-0 h-10 text-[var(--paper)]" fill="currentColor" />
        </section>
    );
}
