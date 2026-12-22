import { Head, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { AdminLocation, AdminLocationsProps } from '@/types';

interface LocationForm {
    name: string;
    region: string;
    country: string;
    summary: string;
    description: string;
    is_published: boolean;
    cover: File | null;
    gallery: File[];
}

const blank: LocationForm = { name: '', region: '', country: '', summary: '', description: '', is_published: true, cover: null, gallery: [] };

export default function AdminLocations({ locations }: AdminLocationsProps) {
    const [editing, setEditing] = useState<number | null>(null);
    const form = useForm<LocationForm>(blank);

    function load(location: AdminLocation) {
        setEditing(location.id);
        form.setData({ ...blank, name: location.name, region: location.region, country: location.country, summary: location.summary, description: location.description, is_published: location.is_published });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(editing ? `/admin/locations/${editing}` : '/admin/locations', {
            forceFormData: true,
            onSuccess: () => { setEditing(null); form.reset(); },
        });
    }

    return (
        <PanelLayout role="admin" title="Locations">
            <Head title="Locations" />
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
                <div className="space-y-3">
                    {locations.map((location) => (
                        <article key={location.id} className="rounded-xl border border-border bg-card p-4">
                            <h2 className="font-semibold">{location.name}</h2>
                            <p className="text-sm text-muted-foreground">{location.region}, {location.country} · {location.frames.length} photos on the card · {location.is_published ? 'Published' : 'Hidden'}</p>
                            {location.frames.length > 0 ? (
                                <div className="mt-3 flex gap-2 overflow-x-auto">
                                    {location.frames.map((url) => (
                                        <img key={url} src={url} alt="" className="h-14 w-20 shrink-0 rounded-md object-cover" />
                                    ))}
                                </div>
                            ) : null}
                            <div className="mt-3 flex gap-2">
                                <Button type="button" size="sm" variant="outline" onClick={() => load(location)}>Edit</Button>
                                <Button type="button" size="sm" variant="ghost" onClick={() => { if (confirm('Delete this destination?')) router.delete(`/admin/locations/${location.id}`); }}>Delete</Button>
                            </div>
                        </article>
                    ))}
                </div>
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">{editing ? 'Edit destination' : 'New destination'}</h2>
                    <Field label="Name" error={form.errors.name}><Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></Field>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Field label="Region" error={form.errors.region}><Input value={form.data.region} onChange={(event) => form.setData('region', event.target.value)} /></Field>
                        <Field label="Country" error={form.errors.country}><Input value={form.data.country} onChange={(event) => form.setData('country', event.target.value)} /></Field>
                    </div>
                    <Field label="Summary" error={form.errors.summary}><Textarea value={form.data.summary} onChange={(event) => form.setData('summary', event.target.value)} /></Field>
                    <Field label="Description" error={form.errors.description}><Textarea value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} /></Field>
                    <Field label="Cover" error={form.errors.cover}><input type="file" accept="image/*" onChange={(event) => form.setData('cover', event.target.files?.[0] ?? null)} /></Field>
                    <Field label="Gallery — add more than one. The card and the top banner turn through them." error={form.errors.gallery}><input type="file" accept="image/*" multiple onChange={(event) => form.setData('gallery', Array.from(event.target.files ?? []))} /></Field>
                    <Field label="Visibility">
                        <Select value={form.data.is_published ? '1' : '0'} onChange={(event) => form.setData('is_published', event.target.value === '1')}>
                            <option value="1">Published</option>
                            <option value="0">Hidden</option>
                        </Select>
                    </Field>
                    <Button type="submit" disabled={form.processing}>Save destination</Button>
                </form>
            </div>
        </PanelLayout>
    );
}
