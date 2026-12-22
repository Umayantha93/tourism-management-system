import { Head, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import { moneyExact, ratingLabel } from '@/lib/format';
import type { AdminDriversProps, DriverAccount } from '@/types';

interface DriverForm {
    name: string;
    email: string;
    phone: string;
    password: string;
    bio: string;
    license_number: string;
    is_active: boolean;
    photo: File | null;
}

const blank: DriverForm = { name: '', email: '', phone: '', password: '', bio: '', license_number: '', is_active: true, photo: null };

export default function AdminDrivers({ drivers }: AdminDriversProps) {
    const [editing, setEditing] = useState<number | null>(null);
    const form = useForm<DriverForm>(blank);

    function load(driver: DriverAccount) {
        setEditing(driver.id);
        form.setData({
            name: driver.name,
            email: driver.email,
            phone: driver.phone ?? '',
            password: '',
            bio: driver.bio ?? '',
            license_number: driver.license_number ?? '',
            is_active: driver.is_active,
            photo: null,
        });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        const url = editing ? `/admin/drivers/${editing}` : '/admin/drivers';
        form.post(url, { forceFormData: true, onSuccess: () => { setEditing(null); form.reset(); } });
    }

    return (
        <PanelLayout role="admin" title="Drivers">
            <Head title="Drivers" />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-3">
                    {drivers.map((driver) => (
                        <article key={driver.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <h2 className="font-semibold">{driver.name}</h2>
                                    <p className="text-sm text-muted-foreground">{driver.email}{driver.phone ? ` · ${driver.phone}` : ''}</p>
                                    <p className="text-sm">Balance {moneyExact(driver.balance)} · {ratingLabel(driver.rating_avg)} stars · {driver.is_active ? 'Active' : 'Inactive'}</p>
                                    {driver.license_number ? <p className="text-xs text-muted-foreground">License {driver.license_number}</p> : null}
                                </div>
                                <div className="flex gap-2">
                                    <Button type="button" size="sm" variant="outline" onClick={() => load(driver)}>Edit</Button>
                                    <Button type="button" size="sm" variant="ghost" onClick={() => { if (confirm('Delete this driver?')) router.delete(`/admin/drivers/${driver.id}`); }}>Delete</Button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">{editing ? 'Edit driver' : 'New driver'}</h2>
                    <Field label="Name" error={form.errors.name}><Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></Field>
                    <Field label="Email" error={form.errors.email}><Input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></Field>
                    <Field label="Phone" error={form.errors.phone}><Input value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} /></Field>
                    <Field label={editing ? 'New password' : 'Password'} error={form.errors.password}><Input type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} /></Field>
                    <Field label="License" error={form.errors.license_number}><Input value={form.data.license_number} onChange={(event) => form.setData('license_number', event.target.value)} /></Field>
                    <Field label="Bio" error={form.errors.bio}><Textarea value={form.data.bio} onChange={(event) => form.setData('bio', event.target.value)} /></Field>
                    <Field label="Photo" error={form.errors.photo}><input type="file" accept="image/*" onChange={(event) => form.setData('photo', event.target.files?.[0] ?? null)} /></Field>
                    <Field label="Status">
                        <Select value={form.data.is_active ? '1' : '0'} onChange={(event) => form.setData('is_active', event.target.value === '1')}>
                            <option value="1">Active</option>
                            <option value="0">Inactive</option>
                        </Select>
                    </Field>
                    <div className="flex gap-2">
                        <Button type="submit" disabled={form.processing}>{editing ? 'Save changes' : 'Add driver'}</Button>
                        {editing ? <Button type="button" variant="outline" onClick={() => { setEditing(null); form.reset(); }}>Cancel</Button> : null}
                    </div>
                </form>
            </div>
        </PanelLayout>
    );
}
