import { Link } from '@inertiajs/react';
import { OfferBanner } from '@/components/OfferBanner';
import { PriceTag } from '@/components/PriceTag';
import type { PackageCardData } from '@/types';

export function PackageCard({ item }: { item: PackageCardData }) {
    return (
        <Link href={`/packages/${item.slug}`} className="group block overflow-hidden rounded-[1.4rem] bg-white shadow-lg shadow-slate-900/10">
            <div className="relative aspect-[4/5] bg-muted">
                {item.cover_url ? <img src={item.cover_url} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : null}
                {item.pricing.has_active_offer && item.pricing.offer_label ? (
                    <OfferBanner label={item.pricing.offer_label} className="absolute left-3 top-3 rounded-md" />
                ) : null}
            </div>
            <div className="space-y-2 p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {item.location.name} · {item.duration_days} days
                </p>
                <h3 className="font-display text-xl group-hover:text-primary">{item.name}</h3>
                <p className="line-clamp-2 text-sm text-muted-foreground">{item.summary}</p>
                <PriceTag pricing={item.pricing} />
            </div>
        </Link>
    );
}
