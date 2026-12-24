import { Link } from '@inertiajs/react';
import { CalendarDays, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { money } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { PackageCardData } from '@/types';

const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function startOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isoDate(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${date.getFullYear()}-${month}-${day}`;
}

function addDays(date: Date, amount: number): Date {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);

    return next;
}

function monthLabel(date: Date): string {
    return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);
}

export function BookTrip({ packages }: { packages: PackageCardData[] }) {
    const today = startOfDay(new Date());
    const [selectedPackage, setSelectedPackage] = useState(packages[0]?.slug ?? '');
    const [guests, setGuests] = useState(2);
    const [cursor, setCursor] = useState(today);
    const [selected, setSelected] = useState(today);

    const trip = packages.find((item) => item.slug === selectedPackage) ?? packages[0];
    const maxGuests = trip?.max_guests ?? 8;
    const weekStart = addDays(cursor, -cursor.getDay());
    const days = useMemo(() => Array.from({ length: 7 }, (_, index) => addDays(weekStart, index)), [weekStart]);

    if (!trip) {
        return null;
    }

    const party = Math.min(Math.max(1, guests), maxGuests);
    const checkout = `/packages/${trip.slug}/checkout?travel_date=${isoDate(selected)}&guests=${party}`;
    const price = trip.pricing.has_active_offer ? trip.pricing.discounted_price : trip.pricing.base_price;

    return (
        <section id="book-a-trip" className="relative bg-[var(--paper)] px-4 py-16 sm:py-20">
            <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-5">
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">Book a trip</p>
                    <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                        Find Your
                        <span className="block">Perfect Trip</span>
                    </h2>
                    <p className="max-w-md text-base leading-7 text-muted-foreground">
                        Pick a date, a party size, and a Waybound package. The fare stays in US dollars, and any live offer is already on the card.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {packages.map((item) => {
                            const active = item.slug === trip.slug;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setSelectedPackage(item.slug)}
                                    className={cn(
                                        'rounded-full px-4 py-2 text-sm transition',
                                        active ? 'bg-primary text-primary-foreground' : 'bg-white text-foreground shadow-sm ring-1 ring-border hover:ring-primary/40',
                                    )}
                                >
                                    {item.name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="rounded-[2rem] bg-white p-5 shadow-[0_24px_60px_-28px_rgba(15,40,80,0.35)] ring-1 ring-black/5 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setCursor(today);
                                setSelected(today);
                            }}
                            className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium"
                        >
                            <CalendarDays className="size-4" />
                            Today
                        </button>
                        <div className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-1">
                            <button type="button" className="rounded-full p-1.5 hover:bg-white" onClick={() => setCursor(addDays(cursor, -7))} aria-label="Previous week">
                                <ChevronLeft className="size-4" />
                            </button>
                            <span className="min-w-36 px-2 text-center text-sm font-medium">{monthLabel(selected)}</span>
                            <button type="button" className="rounded-full p-1.5 hover:bg-white" onClick={() => setCursor(addDays(cursor, 7))} aria-label="Next week">
                                <ChevronRight className="size-4" />
                            </button>
                        </div>
                        <div className="ml-auto inline-flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-sm font-medium">
                            <Users className="size-4" />
                            <button type="button" className="px-1" onClick={() => setGuests((value) => Math.max(1, value - 1))} aria-label="Fewer guests">
                                −
                            </button>
                            <span>
                                {party}/{maxGuests}
                            </span>
                            <button type="button" className="px-1" onClick={() => setGuests((value) => Math.min(maxGuests, value + 1))} aria-label="More guests">
                                +
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-7 gap-2">
                        {days.map((day) => {
                            const past = day < today;
                            const active = isoDate(day) === isoDate(selected);

                            return (
                                <button
                                    key={isoDate(day)}
                                    type="button"
                                    disabled={past}
                                    onClick={() => {
                                        setSelected(day);
                                        setCursor(day);
                                    }}
                                    className={cn(
                                        'flex min-h-24 flex-col items-center justify-center gap-2 rounded-full px-1 py-3 text-sm transition',
                                        active && 'bg-primary text-primary-foreground shadow-lg shadow-primary/25',
                                        !active && !past && 'bg-muted/80 text-foreground hover:bg-muted',
                                        past && 'cursor-not-allowed text-muted-foreground/50',
                                    )}
                                >
                                    <span className={cn('text-xs', active ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{weekdays[day.getDay()]}</span>
                                    <span className="text-base font-semibold">{day.getDate()}</span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-5">
                        <div>
                            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                                {trip.location.name} · {trip.duration_days} days
                            </p>
                            <p className="mt-1 font-display text-2xl">{trip.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {money(price)} per guest · {party} guest{party === 1 ? '' : 's'}
                            </p>
                        </div>
                        <Link
                            href={checkout}
                            className="inline-flex items-center gap-3 rounded-full bg-primary py-1.5 pl-5 pr-1.5 text-sm font-medium text-primary-foreground"
                        >
                            Book a trip
                            <span className="flex size-8 items-center justify-center rounded-full bg-white text-primary">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
