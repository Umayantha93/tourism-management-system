import { Head, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import { money } from '@/lib/format';
import type { AdminPackage, AdminPackagesProps } from '@/types';

interface SightInput {
    name: string;
    summary: string;
}

interface ActivityInput {
    name: string;
    summary: string;
    price: string;
}

interface StayInput {
    name: string;
    summary: string;
    discount_percent: string;
}

interface PackageForm {
    location_id: string;
    name: string;
    summary: string;
    description: string;
    duration_days: number;
    base_price: string;
    max_guests: number;
    inclusions: string;
    is_published: boolean;
    cover: File | null;
    gallery: File[];
    sights: SightInput[];
    activities: ActivityInput[];
    stays: StayInput[];
}

export default function AdminPackages({ packages, locations }: AdminPackagesProps) {
    const blank: PackageForm = {
        location_id: locations[0] ? String(locations[0].id) : '',
        name: '',
        summary: '',
        description: '',
        duration_days: 5,
        base_price: '',
        max_guests: 8,
        inclusions: '',
        is_published: true,
        cover: null,
        gallery: [],
        sights: [],
        activities: [],
        stays: [],
    };
    const [editing, setEditing] = useState<number | null>(null);
    const form = useForm<PackageForm>(blank);
    const fieldErrors = form.errors as Record<string, string | undefined>;

    function load(item: AdminPackage) {
        setEditing(item.id);
        form.setData({
            ...blank,
            location_id: String(item.location_id),
            name: item.name,
            summary: item.summary,
            description: item.description,
            duration_days: item.duration_days,
            base_price: item.base_price,
            max_guests: item.max_guests,
            inclusions: item.inclusions,
            is_published: item.is_published,
            sights: item.sights.map((sight) => ({ name: sight.name, summary: sight.summary })),
            activities: item.activities.map((activity) => ({ name: activity.name, summary: activity.summary, price: activity.price })),
            stays: item.stays.map((stay) => ({ name: stay.name, summary: stay.summary, discount_percent: String(stay.discount_percent) })),
        });
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post(editing ? `/admin/packages/${editing}` : '/admin/packages', {
            forceFormData: true,
            onSuccess: () => {
                setEditing(null);
                form.setData(blank);
            },
        });
    }

    return (
        <PanelLayout role="admin" title="Packages">
            <Head title="Packages" />
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
                <div className="space-y-3">
                    {packages.map((item) => (
                        <article key={item.id} className="rounded-xl border border-border bg-card p-4">
                            <div className="flex items-center gap-2">
                                <h2 className="font-semibold">{item.name}</h2>
                                {item.pricing.has_active_offer && item.pricing.offer_label ? <Badge variant="offer">{item.pricing.offer_label}</Badge> : null}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                {item.location_name} · {item.duration_days} days · {money(item.base_price)} · {item.is_published ? 'Published' : 'Hidden'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                                {item.sights.length} places nearby · {item.activities.length} add-ons · {item.stays.length} hotels
                            </p>
                            <div className="mt-3 flex gap-2">
                                <Button type="button" size="sm" variant="outline" onClick={() => load(item)}>
                                    Edit
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                        if (confirm('Delete this package?')) router.delete(`/admin/packages/${item.id}`);
                                    }}
                                >
                                    Delete
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
                <form onSubmit={submit} className="space-y-3 rounded-xl border border-border bg-card p-4">
                    <h2 className="font-semibold">{editing ? 'Edit package' : 'New package'}</h2>
                    <Field label="Location" error={form.errors.location_id}>
                        <Select value={form.data.location_id} onChange={(event) => form.setData('location_id', event.target.value)}>
                            {locations.map((location) => (
                                <option key={location.id} value={location.id}>
                                    {location.name}
                                </option>
                            ))}
                        </Select>
                    </Field>
                    <Field label="Name" error={form.errors.name}>
                        <Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                    </Field>
                    <Field label="Summary" error={form.errors.summary}>
                        <Textarea value={form.data.summary} onChange={(event) => form.setData('summary', event.target.value)} />
                    </Field>
                    <Field label="Description" error={form.errors.description}>
                        <Textarea value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} />
                    </Field>
                    <div className="grid gap-3 sm:grid-cols-3">
                        <Field label="Days" error={form.errors.duration_days}>
                            <Input type="number" value={form.data.duration_days} onChange={(event) => form.setData('duration_days', Number(event.target.value))} />
                        </Field>
                        <Field label="Price" error={form.errors.base_price}>
                            <Input value={form.data.base_price} onChange={(event) => form.setData('base_price', event.target.value)} />
                        </Field>
                        <Field label="Guests" error={form.errors.max_guests}>
                            <Input type="number" value={form.data.max_guests} onChange={(event) => form.setData('max_guests', Number(event.target.value))} />
                        </Field>
                    </div>
                    <Field label="Inclusions, one per line" error={form.errors.inclusions}>
                        <Textarea value={form.data.inclusions} onChange={(event) => form.setData('inclusions', event.target.value)} />
                    </Field>

                    <section className="space-y-2 border-t border-border pt-3">
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-medium">Places around</h3>
                            <Button type="button" size="sm" variant="outline" onClick={() => form.setData('sights', [...form.data.sights, { name: '', summary: '' }])}>
                                Add a place
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Nearby spots a guest can see from this trip. Habarana, for a Sigiriya package, where elephants can be seen.</p>
                        {form.data.sights.map((sight, index) => (
                            <div key={index} className="space-y-2 rounded-lg border border-border p-3">
                                <Field label="Place" error={fieldErrors[`sights.${index}.name`]}>
                                    <Input
                                        value={sight.name}
                                        onChange={(event) => form.setData('sights', form.data.sights.map((row, rowIndex) => (rowIndex === index ? { ...row, name: event.target.value } : row)))}
                                    />
                                </Field>
                                <Field label="What you can see or do there" error={fieldErrors[`sights.${index}.summary`]}>
                                    <Textarea
                                        value={sight.summary}
                                        onChange={(event) => form.setData('sights', form.data.sights.map((row, rowIndex) => (rowIndex === index ? { ...row, summary: event.target.value } : row)))}
                                    />
                                </Field>
                                <Button type="button" size="sm" variant="ghost" onClick={() => form.setData('sights', form.data.sights.filter((_, rowIndex) => rowIndex !== index))}>
                                    Remove
                                </Button>
                            </div>
                        ))}
                    </section>

                    <section className="space-y-2 border-t border-border pt-3">
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-medium">Add-ons</h3>
                            <Button type="button" size="sm" variant="outline" onClick={() => form.setData('activities', [...form.data.activities, { name: '', summary: '', price: '' }])}>
                                Add an activity
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">Optional extras a guest can include at checkout. The price is per guest, in US dollars, and is added to the bill.</p>
                        {form.data.activities.map((activity, index) => (
                            <div key={index} className="space-y-2 rounded-lg border border-border p-3">
                                <Field label="Activity" error={fieldErrors[`activities.${index}.name`]}>
                                    <Input
                                        value={activity.name}
                                        onChange={(event) =>
                                            form.setData(
                                                'activities',
                                                form.data.activities.map((row, rowIndex) => (rowIndex === index ? { ...row, name: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Field label="What it is" error={fieldErrors[`activities.${index}.summary`]}>
                                    <Textarea
                                        value={activity.summary}
                                        onChange={(event) =>
                                            form.setData(
                                                'activities',
                                                form.data.activities.map((row, rowIndex) => (rowIndex === index ? { ...row, summary: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Field label="Price per guest" error={fieldErrors[`activities.${index}.price`]}>
                                    <Input
                                        value={activity.price}
                                        onChange={(event) =>
                                            form.setData(
                                                'activities',
                                                form.data.activities.map((row, rowIndex) => (rowIndex === index ? { ...row, price: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Button type="button" size="sm" variant="ghost" onClick={() => form.setData('activities', form.data.activities.filter((_, rowIndex) => rowIndex !== index))}>
                                    Remove
                                </Button>
                            </div>
                        ))}
                    </section>

                    <section className="space-y-2 border-t border-border pt-3">
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-medium">Hotels nearby</h3>
                            <Button type="button" size="sm" variant="outline" onClick={() => form.setData('stays', [...form.data.stays, { name: '', summary: '', discount_percent: '10' }])}>
                                Add a hotel
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">If the guest books the room through the site, the desk arranges this discount. The room is not added to the trip price.</p>
                        {form.data.stays.map((stay, index) => (
                            <div key={index} className="space-y-2 rounded-lg border border-border p-3">
                                <Field label="Hotel" error={fieldErrors[`stays.${index}.name`]}>
                                    <Input
                                        value={stay.name}
                                        onChange={(event) =>
                                            form.setData(
                                                'stays',
                                                form.data.stays.map((row, rowIndex) => (rowIndex === index ? { ...row, name: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Field label="Why it fits the trip" error={fieldErrors[`stays.${index}.summary`]}>
                                    <Textarea
                                        value={stay.summary}
                                        onChange={(event) =>
                                            form.setData(
                                                'stays',
                                                form.data.stays.map((row, rowIndex) => (rowIndex === index ? { ...row, summary: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Field label="Discount percent" error={fieldErrors[`stays.${index}.discount_percent`]}>
                                    <Input
                                        type="number"
                                        min={1}
                                        max={40}
                                        value={stay.discount_percent}
                                        onChange={(event) =>
                                            form.setData(
                                                'stays',
                                                form.data.stays.map((row, rowIndex) => (rowIndex === index ? { ...row, discount_percent: event.target.value } : row)),
                                            )
                                        }
                                    />
                                </Field>
                                <Button type="button" size="sm" variant="ghost" onClick={() => form.setData('stays', form.data.stays.filter((_, rowIndex) => rowIndex !== index))}>
                                    Remove
                                </Button>
                            </div>
                        ))}
                    </section>

                    <Field label="Cover">
                        <input type="file" accept="image/*" onChange={(event) => form.setData('cover', event.target.files?.[0] ?? null)} />
                    </Field>
                    <Field label="Gallery — more than one photo joins the banner">
                        <input type="file" accept="image/*" multiple onChange={(event) => form.setData('gallery', Array.from(event.target.files ?? []))} />
                    </Field>
                    <Field label="Visibility">
                        <Select value={form.data.is_published ? '1' : '0'} onChange={(event) => form.setData('is_published', event.target.value === '1')}>
                            <option value="1">Published</option>
                            <option value="0">Hidden</option>
                        </Select>
                    </Field>
                    <Button type="submit" disabled={form.processing}>
                        Save package
                    </Button>
                </form>
            </div>
        </PanelLayout>
    );
}
