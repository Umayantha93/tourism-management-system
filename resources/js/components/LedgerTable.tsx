import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { dateLabel, moneyExact } from '@/lib/format';
import type { LedgerEntry } from '@/types';

export function LedgerTable({ entries, showDriver = false }: { entries: LedgerEntry[]; showDriver?: boolean }) {
    if (entries.length === 0) {
        return <p className="text-sm text-muted-foreground">No ledger entries yet.</p>;
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>When</TableHead>
                    {showDriver ? <TableHead>Driver</TableHead> : null}
                    <TableHead>Entry</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Balance</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {entries.map((entry) => (
                    <TableRow key={entry.id}>
                        <TableCell>{dateLabel(entry.created_at)}</TableCell>
                        {showDriver ? <TableCell>{entry.driver_name}</TableCell> : null}
                        <TableCell>
                            <p>{entry.description}</p>
                            {entry.tour ? <p className="text-xs text-muted-foreground">{entry.tour}</p> : null}
                        </TableCell>
                        <TableCell>
                            <Badge variant={entry.type === 'credit' ? 'good' : 'warn'}>{entry.type === 'credit' ? 'Credit' : 'Payout'}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">{moneyExact(entry.amount)}</TableCell>
                        <TableCell className="text-right">{moneyExact(entry.balance_after)}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
