import { Head, Link } from '@inertiajs/react';
import { DriverCard } from '@/components/DriverCard';
import { ImageReel } from '@/components/ImageReel';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { PackageCard } from '@/components/PackageCard';
import { Button } from '@/components/ui/button';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { HomePageProps } from '@/types';

export default function Home({ locations, packages, experiences, drivers }: HomePageProps) {
    const hero = locations[0];

    return (
        <PublicLayout>
            <Head title="Journeys" />
            <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-16">
                <div className="space-y-5">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">Sri Lanka · priced in US dollars</p>
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Fort walls, tea hills, and the price on the same page.</h1>
                    <p className="max-w-xl text-lg leading-8 text-muted-foreground">
                        Browse Galle, Kandy, Ella, and Sigiriya, then book in US dollars. Offers stay visible: the old price, the new price, and a red banner when the reduction is live.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href="/packages">See packages</Link>
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/locations">Browse locations</Link>
                        </Button>
                    </div>
                </div>
                {hero && hero.frames.length > 0 ? (
                    <ImageReel images={hero.frames} alt={hero.name} className="aspect-[4/3] w-full rounded-2xl" />
                ) : null}
            </section>

            <section className="mx-auto max-w-6xl space-y-5 px-4">
                <h2 className="text-2xl font-semibold">Places</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {locations.map((location) => (
                        <Link key={location.id} href={`/locations/${location.slug}`} className="overflow-hidden rounded-xl border border-border bg-card">
                            {location.frames.length > 0 ? (
                                <ImageReel images={location.frames} alt={location.name} className="aspect-[4/3] w-full" interval={4500} delay={(location.id % 4) * 700} />
                            ) : null}
                            <div className="space-y-1 p-4">
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">{location.country}</p>
                                <h3 className="font-semibold">{location.name}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-14 max-w-6xl space-y-5 px-4">
                <h2 className="text-2xl font-semibold">Packages on offer</h2>
                <div className="grid gap-5 md:grid-cols-2">
                    {packages.map((item) => (
                        <PackageCard key={item.id} item={item} />
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-14 max-w-6xl space-y-5 px-4">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-2xl font-semibold">Drivers</h2>
                    <Link href="/drivers" className="text-sm text-primary">
                        Full directory
                    </Link>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                    {drivers.map((driver) => (
                        <DriverCard key={driver.id} driver={driver} />
                    ))}
                </div>
            </section>

            {experiences.length > 0 ? (
                <section className="mx-auto mt-14 max-w-6xl space-y-5 px-4">
                    <h2 className="text-2xl font-semibold">Recent experiences</h2>
                    {experiences.map((experience) => (
                        <ExperienceGallery key={experience.id} experience={experience} />
                    ))}
                </section>
            ) : null}
        </PublicLayout>
    );
}
