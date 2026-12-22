import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { LedgerTable } from '@/components/LedgerTable';
import { Pagination } from '@/components/Pagination';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact } from '@/lib/format';
import type { AdminLedgerProps } from '@/types';

export default function AdminLedger({ summary, payments, payouts, drivers }: AdminLedgerProps) {
    const form = useForm({ driver_id: drivers[0] ? String(drivers[0].id) : '', amount: '', note: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/admin/payouts', { onSuccess: () => form.reset('amount', 'note') });
    }

    return (
        <PanelLayout role="admin" title="Ledger">
            <Head title="Ledger" />
            <div className="grid gap-4 sm:grid-cols-3">
                <Card><CardHeader><CardTitle>Customer revenue</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{moneyExact(summary.revenue)}</CardContent></Card>
                <Card><CardHeader><CardTitle>Outstanding balances</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{moneyExact(summary.outstanding_balances)}</CardContent></Card>
                <Card><CardHeader><CardTitle>Payouts settled</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">{moneyExact(summary.payouts)}</CardContent></Card>
            </div>
            <section className="space-y-3">
                <h2 className="text-lg font-semibold">Incoming payments</h2>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Guest</TableHead>
                            <TableHead>Booking</TableHead>
                            <TableHead>Method</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {payments.data.map((payment) => (
                            <TableRow key={payment.id}>
                                <TableCell>{payment.customer_name}</TableCell>
                                <TableCell>{payment.booking_reference} · {payment.package_name}<span className="block text-xs text-muted-foreground">{dateLabel(payment.paid_at)}</span></TableCell>
                                <TableCell>{payment.method}</TableCell>
                                <TableCell className="text-right">{moneyExact(payment.amount)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Pagination page={payments} />
            </section>
            <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">Settle a payout</h2>
                    <Field label="Driver" error={form.errors.driver_id}>
                        <Select value={form.data.driver_id} onChange={(event) => form.setData('driver_id', event.target.value)}>
                            {drivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name} · {moneyExact(driver.balance)}</option>)}
                        </Select>
                    </Field>
                    <Field label="Amount" error={form.errors.amount}><Input value={form.data.amount} onChange={(event) => form.setData('amount', event.target.value)} /></Field>
                    <Field label="Note" error={form.errors.note}><Input value={form.data.note} onChange={(event) => form.setData('note', event.target.value)} /></Field>
                    <Button type="submit" disabled={form.processing}>Record payout</Button>
                </form>
                <div className="space-y-3">
                    <h2 className="text-lg font-semibold">Payout history</h2>
                    <LedgerTable entries={payouts} showDriver />
                </div>
            </section>
        </PanelLayout>
    );
}
