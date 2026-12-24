import { Head } from '@inertiajs/react';
import { PackageCard } from '@/components/PackageCard';
import { PageHero, cycleImages, type HeroSlide } from '@/components/PageHero';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { PackagesIndexProps } from '@/types';

export default function PackagesIndex({ packages }: PackagesIndexProps) {
    const catalog = [...new Set(packages.flatMap((item) => item.frames))];
    const photos = catalog.length > 0 ? ['/images/destinations/nine-arch-train.jpg', ...catalog] : ['/images/destinations/nine-arch-train.jpg'];
    const slides: HeroSlide[] = [
        {
            images: photos,
            eyebrow: 'Packages · US dollars',
            title: 'The trip, the length, and the price after any live offer.',
            text: 'A clear original price, the discounted price, and a red banner when the reduction is live.',
        },
        {
            images: cycleImages(photos, 1),
            eyebrow: 'Safe trips',
            title: 'Safe trips and quality services.',
            text: 'Named drivers, small groups, and a desk that stays with the booking from the quote to the last drop-off.',
        },
        {
            images: cycleImages(photos, 2),
            eyebrow: 'Add it in',
            title: 'A small charge, on the same bill.',
            text: 'Elephant bathing, a village lunch, a sunrise climb. Include them when you book. The price is per guest, in US dollars.',
        },
        {
            images: cycleImages(photos, 3),
            eyebrow: 'Stays',
            title: 'Hotels around the route, with a site discount.',
            text: 'Book the room through Waybound and the desk arranges a small reduction on the stay.',
        },
    ];

    return (
        <PublicLayout>
            <Head title="Packages" />
            <PageHero slides={slides} size="slim" />
            <div className="bg-[var(--paper)]">
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <div className="grid gap-5 md:grid-cols-2">
                        {packages.map((item) => (
                            <PackageCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
