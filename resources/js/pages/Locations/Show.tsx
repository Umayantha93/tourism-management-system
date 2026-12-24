import { Head, Link } from '@inertiajs/react';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { ImageReel } from '@/components/ImageReel';
import { PackageCard } from '@/components/PackageCard';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { LocationShowProps } from '@/types';

export default function LocationShow({ location, packages, experiences }: LocationShowProps) {
    const frames = location.frames.length > 0 ? location.frames : [location.cover_url].filter((url): url is string => Boolean(url));

    return (
        <PublicLayout>
            <Head title={location.name} />
            <div className="bg-[var(--paper)]">
            <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-4">
                        <p className="text-xs uppercase tracking-[0.16em] text-primary">
                            {location.region}, {location.country}
                        </p>
                        <h1 className="font-display text-5xl tracking-tight">{location.name}</h1>
                        <p className="text-lg leading-8 text-muted-foreground">{location.description}</p>
                    </div>
                    {frames.length > 0 ? <ImageReel images={frames} alt={location.name} className="aspect-[4/3] w-full rounded-2xl" /> : null}
                </div>
                {frames.length > 1 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {frames.slice(1).map((url) => (
                            <img key={url} src={url} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
                        ))}
                    </div>
                ) : null}
                <section className="space-y-4">
                    <h2 className="font-display text-3xl">Packages</h2>
                    {packages.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            No package is based in this place yet.{' '}
                            <Link href="/packages" className="text-primary">
                                Browse the full list
                            </Link>
                            .
                        </p>
                    ) : null}
                    <div className="grid gap-5 md:grid-cols-2">
                        {packages.map((item) => (
                            <PackageCard key={item.id} item={item} />
                        ))}
                    </div>
                </section>
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold">Guest experiences</h2>
                    {experiences.length === 0 ? <p className="text-sm text-muted-foreground">No published stories from this place yet.</p> : null}
                    {experiences.map((experience) => (
                        <ExperienceGallery key={experience.id} experience={experience} />
                    ))}
                </section>
            </div>
            </div>
        </PublicLayout>
    );
}
