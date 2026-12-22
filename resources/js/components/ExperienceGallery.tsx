import { useState } from 'react';
import { StarRating } from '@/components/StarRating';
import { dateLabel } from '@/lib/format';
import type { ExperienceCard } from '@/types';

export function ExperienceGallery({ experience }: { experience: ExperienceCard }) {
    const [active, setActive] = useState<string | null>(null);

    return (
        <article className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <p className="font-semibold">{experience.author}</p>
                    <p className="text-sm text-muted-foreground">
                        {experience.location_name} · {experience.package_name} · {dateLabel(experience.created_at)}
                    </p>
                </div>
                <StarRating value={experience.rating} />
            </div>
            <p className="text-sm leading-6">{experience.comment}</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {experience.photos.map((photo) =>
                    photo.url ? (
                        <button key={photo.id} type="button" className="aspect-square overflow-hidden rounded-lg bg-muted" onClick={() => setActive(photo.url)}>
                            <img src={photo.url} alt="" className="h-full w-full object-cover" />
                        </button>
                    ) : null,
                )}
            </div>
            {active ? (
                <button type="button" className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 p-4" onClick={() => setActive(null)}>
                    <img src={active} alt="" className="max-h-[85vh] max-w-5xl rounded-lg object-contain" />
                </button>
            ) : null}
        </article>
    );
}
