import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel, titleCase } from '@/lib/format';
import type { AdminToursProps } from '@/types';

export default function AdminTours({ tours, packages }: AdminToursProps) {
    const form = useForm({
        package_id: packages[0] ? String(packages[0].id) : '',
        name: '',
        departs_on: '',
        returns_on: '',
        capacity: 8,
        status: 'scheduled',
        notes: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/admin/tours');
    }

    return (
        <PanelLayout role="admin" title="Tours">
            <Head title="Tours" />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-3">
                    {tours.map((tour) => (
                        <article key={tour.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="font-semibold">{tour.name}</h2>
                                    <p className="text-sm text-muted-foreground">{tour.package_name} · {dateLabel(tour.departs_on)} – {dateLabel(tour.returns_on)} · {tour.assignments_count} turns</p>
                                </div>
                                <Badge>{titleCase(tour.status)}</Badge>
                            </div>
                            <Button asChild size="sm" variant="outline" className="mt-3">
                                <Link href={`/admin/tours/${tour.id}`}>Open tour</Link>
                            </Button>
                        </article>
                    ))}
                </div>
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">New tour</h2>
                    <Field label="Package" error={form.errors.package_id}>
                        <Select value={form.data.package_id} onChange={(event) => form.setData('package_id', event.target.value)}>
                            {packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </Select>
                    </Field>
                    <Field label="Name" error={form.errors.name}><Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></Field>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Departs" error={form.errors.departs_on}><Input type="date" value={form.data.departs_on} onChange={(event) => form.setData('departs_on', event.target.value)} /></Field>
                        <Field label="Returns" error={form.errors.returns_on}><Input type="date" value={form.data.returns_on} onChange={(event) => form.setData('returns_on', event.target.value)} /></Field>
                    </div>
                    <Field label="Capacity" error={form.errors.capacity}><Input type="number" value={form.data.capacity} onChange={(event) => form.setData('capacity', Number(event.target.value))} /></Field>
                    <Field label="Status" error={form.errors.status}>
                        <Select value={form.data.status} onChange={(event) => form.setData('status', event.target.value)}>
                            <option value="draft">Draft</option>
                            <option value="scheduled">Scheduled</option>
                            <option value="in_progress">In progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </Select>
                    </Field>
                    <Field label="Notes" error={form.errors.notes}><Textarea value={form.data.notes} onChange={(event) => form.setData('notes', event.target.value)} /></Field>
                    <Button type="submit" disabled={form.processing}>Create tour</Button>
                </form>
            </div>
        </PanelLayout>
    );
}
