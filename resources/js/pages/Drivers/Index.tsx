import { Head } from '@inertiajs/react';
import { DriverCard } from '@/components/DriverCard';
import { PageHero } from '@/components/PageHero';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { DriversIndexProps } from '@/types';

export default function DriversIndex({ drivers }: DriversIndexProps) {
    return (
        <PublicLayout>
            <Head title="Drivers" />
            <PageHero
                image="/images/destinations/tea-hills.jpg"
                frame="wide"
                eyebrow="Drivers"
                title="The people who take the road."
                text="A public card is a photo, a name, and a star rating. Contact details and earnings stay on the desk."
            />
            <div className="bg-[var(--paper)]">
                <div className="mx-auto max-w-6xl px-4 py-12">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {drivers.map((driver) => (
                            <DriverCard key={driver.id} driver={driver} layout="portrait" />
                        ))}
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
