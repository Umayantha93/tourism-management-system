import { Head, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, moneyExact, titleCase } from '@/lib/format';
import type { AdminTourShowProps } from '@/types';

export default function AdminTourShow({ tour, assignments, drivers, packages }: AdminTourShowProps) {
    const tourForm = useForm({
        package_id: String(tour.package_id),
        name: tour.name,
        departs_on: tour.departs_on,
        returns_on: tour.returns_on,
        capacity: tour.capacity,
        status: tour.status,
        notes: tour.notes ?? '',
    });
    const turnForm = useForm({ driver_id: drivers[0] ? String(drivers[0].id) : '', label: '', starts_at: '', ends_at: '', payout_amount: '', notes: '' });

    function saveTour(event: FormEvent) {
        event.preventDefault();
        tourForm.post(`/admin/tours/${tour.id}`);
    }

    function assign(event: FormEvent) {
        event.preventDefault();
        turnForm.post(`/admin/tours/${tour.id}/turns`, { onSuccess: () => turnForm.reset('label', 'starts_at', 'ends_at', 'payout_amount', 'notes') });
    }

    return (
        <PanelLayout role="admin" title={tour.name}>
            <Head title={tour.name} />
            <form onSubmit={saveTour} className="grid gap-3 rounded-xl border border-border bg-card p-4 md:grid-cols-2">
                <Field label="Package" error={tourForm.errors.package_id}>
                    <Select value={tourForm.data.package_id} onChange={(event) => tourForm.setData('package_id', event.target.value)}>
                        {packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </Select>
                </Field>
                <Field label="Name" error={tourForm.errors.name}><Input value={tourForm.data.name} onChange={(event) => tourForm.setData('name', event.target.value)} /></Field>
                <Field label="Departs" error={tourForm.errors.departs_on}><Input type="date" value={tourForm.data.departs_on} onChange={(event) => tourForm.setData('departs_on', event.target.value)} /></Field>
                <Field label="Returns" error={tourForm.errors.returns_on}><Input type="date" value={tourForm.data.returns_on} onChange={(event) => tourForm.setData('returns_on', event.target.value)} /></Field>
                <Field label="Capacity" error={tourForm.errors.capacity}><Input type="number" value={tourForm.data.capacity} onChange={(event) => tourForm.setData('capacity', Number(event.target.value))} /></Field>
                <Field label="Status" error={tourForm.errors.status}>
                    <Select value={tourForm.data.status} onChange={(event) => tourForm.setData('status', event.target.value as typeof tour.status)}>
                        <option value="draft">Draft</option>
                        <option value="scheduled">Scheduled</option>
                        <option value="in_progress">In progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </Select>
                </Field>
                <div className="md:col-span-2">
                    <Field label="Notes" error={tourForm.errors.notes}><Textarea value={tourForm.data.notes} onChange={(event) => tourForm.setData('notes', event.target.value)} /></Field>
                </div>
                <div className="flex gap-2 md:col-span-2">
                    <Button type="submit" disabled={tourForm.processing}>Update tour</Button>
                    <Button type="button" variant="ghost" onClick={() => { if (confirm('Delete this tour?')) router.delete(`/admin/tours/${tour.id}`); }}>Delete</Button>
                </div>
            </form>

            <section className="space-y-3">
                <h2 className="text-lg font-semibold">Assigned turns</h2>
                {assignments.map((assignment) => (
                    <article key={assignment.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                        <div>
                            <p className="font-medium">{assignment.driver_name} · {assignment.label}</p>
                            <p className="text-sm text-muted-foreground">{dateLabel(assignment.starts_at)} – {dateLabel(assignment.ends_at)} · {moneyExact(assignment.payout_amount)}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Badge>{titleCase(assignment.status)}</Badge>
                            <Select
                                className="w-40"
                                value={assignment.status}
                                onChange={(event) => router.post(`/admin/turns/${assignment.id}`, { status: event.target.value })}
                            >
                                <option value="assigned">Assigned</option>
                                <option value="in_progress">In progress</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </Select>
                        </div>
                    </article>
                ))}
            </section>

            <form onSubmit={assign} className="grid gap-3 rounded-xl border border-border bg-card p-4 md:grid-cols-2">
                <h2 className="font-semibold md:col-span-2">Assign a driver</h2>
                <Field label="Driver" error={turnForm.errors.driver_id}>
                    <Select value={turnForm.data.driver_id} onChange={(event) => turnForm.setData('driver_id', event.target.value)}>
                        {drivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name}</option>)}
                    </Select>
                </Field>
                <Field label="Turn label" error={turnForm.errors.label}><Input value={turnForm.data.label} onChange={(event) => turnForm.setData('label', event.target.value)} /></Field>
                <Field label="Starts" error={turnForm.errors.starts_at}><Input type="datetime-local" value={turnForm.data.starts_at} onChange={(event) => turnForm.setData('starts_at', event.target.value)} /></Field>
                <Field label="Ends" error={turnForm.errors.ends_at}><Input type="datetime-local" value={turnForm.data.ends_at} onChange={(event) => turnForm.setData('ends_at', event.target.value)} /></Field>
                <Field label="Payout" error={turnForm.errors.payout_amount}><Input value={turnForm.data.payout_amount} onChange={(event) => turnForm.setData('payout_amount', event.target.value)} /></Field>
                <Field label="Notes" error={turnForm.errors.notes}><Input value={turnForm.data.notes} onChange={(event) => turnForm.setData('notes', event.target.value)} /></Field>
                <Button type="submit" disabled={turnForm.processing}>Assign turn</Button>
            </form>
        </PanelLayout>
    );
}
