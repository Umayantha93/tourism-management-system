import { Head, Link } from '@inertiajs/react';
import { ArrowLink } from '@/components/ArrowLink';
import { BookTrip } from '@/components/BookTrip';
import { DriverCard } from '@/components/DriverCard';
import { ExperienceGallery } from '@/components/ExperienceGallery';
import { PackageCard } from '@/components/PackageCard';
import { TornEdge } from '@/components/TornEdge';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { HomePageProps } from '@/types';

const showcase = [
    { src: '/images/destinations/mirissa-coconut.jpg', label: 'Mirissa beach', href: '/locations/mirissa' },
    { src: '/images/destinations/nine-arch-train.jpg', label: 'Ella Nine Arch', href: '/locations/ella' },
    { src: '/images/destinations/elephants.jpg', label: 'Elephants at Minneriya', href: '/locations/sigiriya' },
    { src: '/images/destinations/kandy-lake.jpg', label: 'Kandy lake', href: '/locations/kandy' },
];

export default function Home({ locations, packages, experiences, drivers }: HomePageProps) {
    return (
        <PublicLayout>
            <Head title="Journeys" />

            <section className="relative isolate min-h-[92vh] overflow-hidden bg-sky-700 text-white">
                <img src="/images/destinations/mirissa-aerial.jpg" alt="Mirissa beach, Sri Lanka" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-sky-950/45 via-sky-900/25 to-sky-950/55" />
                <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-4 pb-28 pt-32">
                    <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <h1 className="font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl">
                            Discover Sri Lanka
                            <span className="block">in a New Way</span>
                        </h1>
                        <div className="max-w-sm space-y-5 lg:justify-self-end">
                            <p className="text-sm leading-7 text-white/90">
                                Fort walls, tea hills, Mirissa mornings, and the price on the same page. Packages stay in US dollars, with a red banner when an offer is live.
                            </p>
                            <ArrowLink href="/locations">Explore destinations</ArrowLink>
                        </div>
                    </div>
                </div>
                <TornEdge className="absolute inset-x-0 bottom-0 h-12 text-[var(--paper)]" fill="currentColor" />
            </section>

            <BookTrip packages={packages} />

            <section className="relative bg-[var(--paper)] px-4 pb-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <h2 className="font-display text-4xl tracking-tight">Places worth the road</h2>
                        <Link href="/locations" className="text-sm text-primary">
                            All destinations
                        </Link>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {showcase.map((place) => (
                            <Link key={place.label} href={place.href} className="group relative overflow-hidden rounded-[1.6rem]">
                                <img src={place.src} alt={place.label} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-4 text-white">
                                    <p className="font-display text-2xl">{place.label}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {locations.map((location) => (
                            <Link key={location.id} href={`/locations/${location.slug}`} className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/5">
                                <p className="text-xs uppercase tracking-wide text-muted-foreground">{location.region}</p>
                                <p className="font-medium">{location.name}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative mt-10 overflow-hidden bg-sky-600 text-white">
                <TornEdge className="h-10 rotate-180 text-[var(--paper)]" fill="currentColor" />
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-white/80">Packages · US dollars</p>
                            <h2 className="mt-2 font-display text-4xl sm:text-5xl">Adventure travel packages</h2>
                        </div>
                        <ArrowLink href="/packages">See packages</ArrowLink>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                        {packages.map((item, index) => (
                            <div key={item.id} className={index % 2 === 0 ? 'md:-rotate-2' : 'md:rotate-2'}>
                                <PackageCard item={item} />
                            </div>
                        ))}
                    </div>
                </div>
                <TornEdge className="h-10 text-[var(--paper)]" fill="currentColor" />
            </section>

            <section className="relative overflow-hidden bg-[var(--paper)]">
                <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
                    <div className="relative">
                        <img
                            src="/images/destinations/elephants.jpg"
                            alt="Elephants at Minneriya, Sri Lanka"
                            className="aspect-[4/5] w-full rounded-[2rem] object-cover"
                        />
                        <img
                            src="/images/destinations/nine-arch.jpg"
                            alt="Nine Arch Bridge, Ella"
                            className="absolute -bottom-6 -right-4 hidden w-40 rotate-6 rounded-2xl object-cover shadow-xl sm:block sm:w-52"
                        />
                    </div>
                    <div className="space-y-5">
                        <h2 className="font-display text-4xl leading-tight sm:text-5xl">Discover thrilling adventures</h2>
                        <p className="max-w-md text-base leading-7 text-muted-foreground">
                            A Nine Arch morning in Ella, elephants at the tanks near Sigiriya, and a driver who waits out the weather. Add-ons stay on the same bill, priced per guest.
                        </p>
                        <ArrowLink href="/packages/hill-country-line" tone="dark">
                            Book now
                        </ArrowLink>
                    </div>
                </div>
            </section>

            <section className="bg-[var(--paper)] px-4 py-8">
                <div className="mx-auto max-w-6xl space-y-5">
                    <div className="flex items-end justify-between gap-4">
                        <h2 className="font-display text-3xl">Named drivers</h2>
                        <Link href="/drivers" className="text-sm text-primary">
                            Full directory
                        </Link>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                        {drivers.map((driver) => (
                            <DriverCard key={driver.id} driver={driver} />
                        ))}
                    </div>
                </div>
            </section>

            {experiences.length > 0 ? (
                <section className="bg-[var(--paper)] px-4 py-12">
                    <div className="mx-auto max-w-6xl space-y-5">
                        <h2 className="font-display text-3xl">Recent experiences</h2>
                        {experiences.map((experience) => (
                            <ExperienceGallery key={experience.id} experience={experience} />
                        ))}
                    </div>
                </section>
            ) : null}

            <section className="relative isolate min-h-[420px] overflow-hidden text-white">
                <img src="/images/destinations/tea-hills.jpg" alt="Tea hills above Kandy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-sky-950/45" />
                <TornEdge className="absolute inset-x-0 top-0 h-10 rotate-180 text-[var(--paper)]" fill="currentColor" />
                <div className="relative z-10 mx-auto flex min-h-[420px] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
                    <h2 className="font-display text-4xl leading-tight sm:text-5xl">Unique destinations, named drivers, and trips priced in US dollars.</h2>
                    <div className="mt-8">
                        <ArrowLink href="/#book-a-trip">Book a trip</ArrowLink>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
