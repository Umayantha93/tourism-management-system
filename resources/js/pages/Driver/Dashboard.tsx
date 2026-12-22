import { Head } from '@inertiajs/react';
import { LedgerTable } from '@/components/LedgerTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PanelLayout } from '@/layouts/PanelLayout';
import { moneyExact } from '@/lib/format';
import type { DriverDashboardProps } from '@/types';

export default function DriverDashboard({ wallet, entries }: DriverDashboardProps) {
    return (
        <PanelLayout role="driver" title="Wallet">
            <Head title="Wallet" />
            <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle>Balance</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-semibold">{moneyExact(wallet.balance)}</CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Completed turns</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-semibold">{wallet.completed_turns}</CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming turns</CardTitle>
                    </CardHeader>
                    <CardContent className="text-2xl font-semibold">{wallet.upcoming_turns}</CardContent>
                </Card>
            </div>
            <section className="space-y-3">
                <h2 className="text-lg font-semibold">Recent ledger</h2>
                <LedgerTable entries={entries} />
            </section>
        </PanelLayout>
    );
}
