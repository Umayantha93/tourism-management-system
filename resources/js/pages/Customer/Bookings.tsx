import { Head, Link } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact } from '@/lib/format';
import type { CustomerBookingsProps } from '@/types';

export default function CustomerBookings({ bookings }: CustomerBookingsProps) {
    return (
        <PanelLayout role="customer" title="Bookings">
            <Head title="Bookings" />
            <div className="space-y-4">
                {bookings.map((booking) => (
                    <article key={booking.id} className="grid gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-[160px_1fr]">
                        {booking.package.cover_url ? <img src={booking.package.cover_url} alt="" className="h-32 w-full rounded-lg object-cover" /> : <div className="h-32 rounded-lg bg-muted" />}
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg font-semibold">{booking.package.name}</h2>
                                <Badge>{booking.status}</Badge>
                                {booking.offer_label ? <Badge variant="offer">{booking.offer_label}</Badge> : null}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                {booking.reference} · {dateLabel(booking.travel_date)} · {booking.guests} guests
                                {booking.tour ? ` · ${booking.tour.name}` : ''}
                            </p>
                            {booking.extras.length > 0 ? <p className="text-sm text-muted-foreground">Add-ons: {booking.extras.map((extra) => extra.name).join(', ')}</p> : null}
                            {booking.stay_name ? (
                                <p className="text-sm text-muted-foreground">
                                    Stay: {booking.stay_name}
                                    {booking.stay_discount_percent ? ` · ${booking.stay_discount_percent}% off, arranged by the desk` : ''}
                                </p>
                            ) : null}
                            <p className="text-sm">
                                {Number(booking.discount_amount) > 0 ? (
                                    <>
                                        <span className="mr-2 text-muted-foreground line-through">{moneyExact(booking.original_price)}</span>
                                    </>
                                ) : null}
                                <span className="font-semibold">{moneyExact(booking.total_price)}</span>
                                {booking.payment ? <span className="text-muted-foreground"> · {booking.payment.method} · {booking.payment.reference}</span> : null}
                            </p>
                            {booking.can_review ? (
                                <Button asChild size="sm">
                                    <Link href="/customer/experiences/create">Leave a review</Link>
                                </Button>
                            ) : null}
                        </div>
                    </article>
                ))}
            </div>
        </PanelLayout>
    );
}
