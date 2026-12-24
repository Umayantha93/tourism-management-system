import { Head, Link } from '@inertiajs/react';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { ImageReel } from '@/components/ImageReel';
import { Badge } from '@/components/ui/badge';
import { OfferBanner } from '@/components/OfferBanner';
import { PriceTag } from '@/components/PriceTag';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import { dateLabel, moneyExact } from '@/lib/format';
import type { PackageShowProps } from '@/types';

export default function PackageShow({ package: item, experiences }: PackageShowProps) {
    return (
        <PublicLayout>
            <Head title={item.name} />
            <div className="bg-[var(--paper)]">
            <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
                {item.pricing.has_active_offer && item.pricing.offer_label ? <OfferBanner label={item.pricing.offer_label} className="rounded-lg text-sm" /> : null}
                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="space-y-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-primary">
                            {item.location.name} · {item.duration_days} days · up to {item.max_guests} guests
                        </p>
                        <h1 className="font-display text-5xl tracking-tight">{item.name}</h1>
                        <PriceTag pricing={item.pricing} />
                        <p className="text-lg leading-8 text-muted-foreground">{item.description}</p>
                        <Button asChild>
                            <Link href={`/packages/${item.slug}/checkout`}>Book this package</Link>
                        </Button>
                    </div>
                    {item.frames.length > 0 ? <ImageReel images={item.frames} alt={item.name} className="aspect-[4/3] w-full rounded-2xl" /> : null}
                </div>
                {item.images.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {item.images.map((image) =>
                            image.url ? <img key={image.id} src={image.url} alt="" className="aspect-[4/3] rounded-xl object-cover" /> : null,
                        )}
                    </div>
                ) : null}
                <section className="grid gap-8 lg:grid-cols-2">
                    <div>
                        <h2 className="text-xl font-semibold">Included</h2>
                        <ul className="mt-3 space-y-2 text-sm">
                            {item.inclusions.map((inclusion) => (
                                <li key={inclusion}>{inclusion}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">Departures</h2>
                        <ul className="mt-3 space-y-3 text-sm">
                            {item.departures.length === 0 ? <li className="text-muted-foreground">New dates are posted from the desk. You can still reserve a date at checkout.</li> : null}
                            {item.departures.map((departure) => (
                                <li key={departure.id} className="rounded-lg border border-border px-3 py-2">
                                    <p className="font-medium">{departure.name}</p>
                                    <p className="text-muted-foreground">
                                        {dateLabel(departure.departs_on)} – {dateLabel(departure.returns_on)} · {departure.seats_left} seats left
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
                {item.sights.length > 0 ? (
                    <section className="space-y-3">
                        <h2 className="text-2xl font-semibold">Around this trip</h2>
                        <p className="text-sm text-muted-foreground">Places close enough to include while you are here.</p>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {item.sights.map((sight) => (
                                <article key={sight.id} className="rounded-xl border border-border bg-card p-4">
                                    <h3 className="font-semibold">{sight.name}</h3>
                                    <p className="mt-1 text-sm text-muted-foreground">{sight.summary}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                ) : null}
                {item.activities.length > 0 ? (
                    <section className="space-y-3">
                        <h2 className="text-2xl font-semibold">Add to the trip</h2>
                        <p className="text-sm text-muted-foreground">A small charge, per guest, on the same bill. Choose them at checkout.</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {item.activities.map((activity) => (
                                <article key={activity.id} className="rounded-xl border border-border bg-card p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="font-semibold">{activity.name}</h3>
                                        <p className="shrink-0 text-sm font-medium text-primary">{moneyExact(activity.price)}</p>
                                    </div>
                                    <p className="mt-1 text-sm text-muted-foreground">{activity.summary}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                ) : null}
                {item.stays.length > 0 ? (
                    <section className="space-y-3">
                        <h2 className="text-2xl font-semibold">Hotels around the stay</h2>
                        <p className="text-sm text-muted-foreground">Book the room through Waybound and the desk arranges a small discount.</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {item.stays.map((stay) => (
                                <article key={stay.id} className="rounded-xl border border-border bg-card p-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">{stay.name}</h3>
                                        <Badge variant="good">{stay.discount_percent}% off through Waybound</Badge>
                                    </div>
                                    <p className="mt-1 text-sm text-muted-foreground">{stay.summary}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                ) : null}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">From people who went</h2>
                    {experiences.map((experience) => (
                        <ExperienceGallery key={experience.id} experience={experience} />
                    ))}
                </section>
            </div>
            </div>
        </PublicLayout>
    );
}
