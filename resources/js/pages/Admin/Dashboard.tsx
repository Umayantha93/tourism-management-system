import { Head } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact } from '@/lib/format';
import type { AdminDashboardProps } from '@/types';

export default function AdminDashboard({ summary, payments }: AdminDashboardProps) {
    const cards = [
        ['Revenue', moneyExact(summary.revenue)],
        ['Unpaid driver balances', moneyExact(summary.outstanding_balances)],
        ['Reviews waiting', String(summary.pending_reviews)],
        ['Tours in motion', String(summary.upcoming_tours)],
    ];

    return (
        <PanelLayout role="admin" title="Desk">
            <Head title="Desk" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {cards.map(([label, value]) => (
                    <Card key={label}>
                        <CardHeader>
                            <CardTitle>{label}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-2xl font-semibold">{value}</CardContent>
                    </Card>
                ))}
            </div>
            <section className="space-y-3">
                <h2 className="text-lg font-semibold">Latest payments</h2>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Guest</TableHead>
                            <TableHead>Package</TableHead>
                            <TableHead>Reference</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {payments.map((payment) => (
                            <TableRow key={payment.id}>
                                <TableCell>{payment.customer_name}</TableCell>
                                <TableCell>{payment.package_name}</TableCell>
                                <TableCell>
                                    {payment.booking_reference}
                                    <span className="block text-xs text-muted-foreground">{dateLabel(payment.paid_at)}</span>
                                </TableCell>
                                <TableCell className="text-right">{moneyExact(payment.amount)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </section>
        </PanelLayout>
    );
}
