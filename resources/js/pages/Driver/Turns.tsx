import { Head } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact, titleCase } from '@/lib/format';
import type { DriverTurnsProps } from '@/types';

export default function DriverTurns({ turns }: DriverTurnsProps) {
    return (
        <PanelLayout role="driver" title="Turns">
            <Head title="Turns" />
            <div className="space-y-3">
                {turns.map((turn) => (
                    <article key={turn.id} className="rounded-xl border border-border bg-card p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="font-semibold">
                                {turn.tour_name} · {turn.label}
                            </h2>
                            <Badge>{titleCase(turn.status)}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {turn.package_name} · {dateLabel(turn.starts_at)} – {dateLabel(turn.ends_at)}
                        </p>
                        <p className="mt-2 text-sm">Payout {moneyExact(turn.payout_amount)}{turn.credited_at ? ' · credited' : ''}</p>
                    </article>
                ))}
                {turns.length === 0 ? <p className="text-sm text-muted-foreground">No turns assigned yet.</p> : null}
            </div>
        </PanelLayout>
    );
}
