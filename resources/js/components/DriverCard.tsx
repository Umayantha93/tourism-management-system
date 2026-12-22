import { ratingLabel } from '@/lib/format';
import { StarRating } from '@/components/StarRating';
import type { DriverCardData } from '@/types';

export function DriverCard({ driver, layout = 'row' }: { driver: DriverCardData; layout?: 'row' | 'portrait' }) {
    const rating = (
        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <StarRating value={Number(driver.rating_avg)} />
            <span>{ratingLabel(driver.rating_avg)}</span>
        </div>
    );

    if (layout === 'portrait') {
        return (
            <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                {driver.photo_url ? (
                    <img src={driver.photo_url} alt="" className="aspect-[4/5] w-full object-cover" />
                ) : (
                    <div className="aspect-[4/5] w-full bg-muted" />
                )}
                <div className="p-4">
                    <h3 className="text-lg font-semibold">{driver.name}</h3>
                    {rating}
                </div>
            </article>
        );
    }

    return (
        <article className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-4">
                {driver.photo_url ? (
                    <img src={driver.photo_url} alt="" className="h-16 w-16 rounded-full object-cover" />
                ) : (
                    <div className="h-16 w-16 rounded-full bg-muted" />
                )}
                <div>
                    <h3 className="font-semibold">{driver.name}</h3>
                    {rating}
                </div>
            </div>
        </article>
    );
}
