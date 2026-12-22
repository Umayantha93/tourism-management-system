import { Head, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel } from '@/lib/format';
import type { AdminOffersProps, OfferRow } from '@/types';

interface OfferForm {
    package_id: string;
    name: string;
    type: 'percentage' | 'fixed';
    value: string;
    starts_at: string;
    ends_at: string;
    is_active: boolean;
}

export default function AdminOffers({ offers, packages }: AdminOffersProps) {
    const blank: OfferForm = { package_id: packages[0] ? String(packages[0].id) : '', name: '', type: 'percentage', value: '', starts_at: '', ends_at: '', is_active: true };
    const [editing, setEditing] = useState<number | null>(null);
    const form = useForm<OfferForm>(blank);

    function load(offer: OfferRow) {
        setEditing(offer.id);
        form.setData({ package_id: String(offer.package.id), name: offer.name, type: offer.type, value: offer.value, starts_at: offer.starts_at, ends_at: offer.ends_at, is_active: offer.is_active });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(editing ? `/admin/offers/${editing}` : '/admin/offers', { onSuccess: () => { setEditing(null); form.setData(blank); } });
    }

    return (
        <PanelLayout role="admin" title="Offers">
            <Head title="Offers" />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-3">
                    {offers.map((offer) => (
                        <article key={offer.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="font-semibold">{offer.name}</h2>
                                <Badge variant="offer">{offer.label}</Badge>
                                {offer.is_current ? <Badge variant="good">Live</Badge> : <Badge variant="muted">Not live</Badge>}
                            </div>
                            <p className="text-sm text-muted-foreground">{offer.package.name} · {dateLabel(offer.starts_at)} – {dateLabel(offer.ends_at)}</p>
                            <div className="mt-3 flex gap-2">
                                <Button type="button" size="sm" variant="outline" onClick={() => load(offer)}>Edit</Button>
                                <Button type="button" size="sm" variant="ghost" onClick={() => { if (confirm('Delete this offer?')) router.delete(`/admin/offers/${offer.id}`); }}>Delete</Button>
                            </div>
                        </article>
                    ))}
                </div>
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">{editing ? 'Edit offer' : 'New offer'}</h2>
                    <Field label="Package" error={form.errors.package_id}>
                        <Select value={form.data.package_id} onChange={(event) => form.setData('package_id', event.target.value)}>
                            {packages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                        </Select>
                    </Field>
                    <Field label="Name" error={form.errors.name}><Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></Field>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Type" error={form.errors.type}>
                            <Select value={form.data.type} onChange={(event) => form.setData('type', event.target.value as OfferForm['type'])}>
                                <option value="percentage">Percentage</option>
                                <option value="fixed">Fixed amount</option>
                            </Select>
                        </Field>
                        <Field label={form.data.type === 'percentage' ? 'Percent' : 'Amount'} error={form.errors.value}><Input value={form.data.value} onChange={(event) => form.setData('value', event.target.value)} /></Field>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Starts" error={form.errors.starts_at}><Input type="date" value={form.data.starts_at} onChange={(event) => form.setData('starts_at', event.target.value)} /></Field>
                        <Field label="Ends" error={form.errors.ends_at}><Input type="date" value={form.data.ends_at} onChange={(event) => form.setData('ends_at', event.target.value)} /></Field>
                    </div>
                    <Field label="Active">
                        <Select value={form.data.is_active ? '1' : '0'} onChange={(event) => form.setData('is_active', event.target.value === '1')}>
                            <option value="1">Active</option>
                            <option value="0">Paused</option>
                        </Select>
                    </Field>
                    <Button type="submit" disabled={form.processing}>Save offer</Button>
                </form>
            </div>
        </PanelLayout>
    );
}
