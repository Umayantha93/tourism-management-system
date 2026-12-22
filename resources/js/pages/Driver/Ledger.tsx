import { Head } from '@inertiajs/react';
import { LedgerTable } from '@/components/LedgerTable';
import { Pagination } from '@/components/Pagination';
import { PanelLayout } from '@/layouts/PanelLayout';
import { moneyExact } from '@/lib/format';
import type { DriverLedgerProps } from '@/types';

export default function DriverLedger({ balance, entries }: DriverLedgerProps) {
    return (
        <PanelLayout role="driver" title="Ledger">
            <Head title="Ledger" />
            <p className="text-sm text-muted-foreground">Current balance {moneyExact(balance)}</p>
            <LedgerTable entries={entries.data} />
            <Pagination page={entries} />
        </PanelLayout>
    );
}
