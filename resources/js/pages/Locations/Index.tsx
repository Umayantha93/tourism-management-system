import { Head, Link } from '@inertiajs/react';
import { ImageReel } from '@/components/ImageReel';
import { PageHero, cycleImages, type HeroSlide } from '@/components/PageHero';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { LocationsIndexProps } from '@/types';

export default function LocationsIndex({ locations }: LocationsIndexProps) {
    const catalog = [...new Set(locations.flatMap((location) => location.frames))];
    const photos = catalog.length > 0 ? ['/images/destinations/mirissa-aerial.jpg', ...catalog] : ['/images/destinations/mirissa-aerial.jpg'];
    const slides: HeroSlide[] = [
        {
            images: photos,
            eyebrow: 'Sri Lanka',
            title: 'Where the trips actually go.',
            text: 'Mirissa, Galle, Kandy, Ella, and Sigiriya. Each place keeps its own gallery and the notes guests left after they got home.',
        },
        {
            images: cycleImages(photos, 1),
            eyebrow: 'On the road',
            title: 'Safe trips and quality services.',
            text: 'Small groups, named drivers, and a desk that stays with the booking from the quote to the last drop-off.',
        },
        ...locations.map((location) => ({
            images: location.frames.length > 0 ? location.frames : photos,
            eyebrow: `${location.region}, ${location.country}`,
            title: location.name,
            text: location.summary,
        })),
    ];

    return (
        <PublicLayout>
            <Head title="Locations" />
            <PageHero slides={slides} />
            <div className="bg-[var(--paper)]">
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <div className="grid gap-5 sm:grid-cols-2">
                        {locations.map((location) => (
                            <Link key={location.id} href={`/locations/${location.slug}`} className="group overflow-hidden rounded-[1.6rem] bg-white shadow-sm ring-1 ring-black/5">
                                {location.frames.length > 0 ? (
                                    <div className="aspect-[16/9] overflow-hidden">
                                        <ImageReel
                                            images={location.frames}
                                            alt={location.name}
                                            className="h-full w-full transition duration-500 group-hover:scale-[1.03]"
                                            interval={4500}
                                            delay={(location.id % 4) * 700}
                                        />
                                    </div>
                                ) : null}
                                <div className="space-y-2 p-5">
                                    <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                                        {location.region}, {location.country}
                                    </p>
                                    <h2 className="font-display text-3xl group-hover:text-primary">{location.name}</h2>
                                    <p className="text-sm text-muted-foreground">{location.summary}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
