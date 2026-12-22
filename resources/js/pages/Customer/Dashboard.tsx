import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact } from '@/lib/format';
import type { CustomerDashboardProps } from '@/types';

export default function CustomerDashboard({ bookings, open_threads }: CustomerDashboardProps) {
    return (
        <PanelLayout role="customer" title="Your trips">
            <Head title="Your trips" />
            <p className="text-sm text-muted-foreground">{open_threads} conversation{open_threads === 1 ? '' : 's'} with the desk.</p>
            <div className="grid gap-4">
                {bookings.map((booking) => (
                    <article key={booking.id} className="rounded-xl border border-border bg-card p-4">
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">{booking.reference}</p>
                        <h2 className="text-lg font-semibold">{booking.package.name}</h2>
                        <p className="text-sm text-muted-foreground">
                            {dateLabel(booking.travel_date)} · {booking.guests} guests · {moneyExact(booking.total_price)}
                            {booking.extras.length > 0 ? ` · ${booking.extras.map((extra) => extra.name).join(', ')}` : ''}
                            {booking.stay_name ? ` · ${booking.stay_name}${booking.stay_discount_percent ? ` (${booking.stay_discount_percent}% off)` : ''}` : ''}
                        </p>
                    </article>
                ))}
                {bookings.length === 0 ? <p className="text-sm text-muted-foreground">No bookings yet.</p> : null}
            </div>
            <Button asChild variant="outline">
                <Link href="/packages">Find another journey</Link>
            </Button>
        </PanelLayout>
    );
}
