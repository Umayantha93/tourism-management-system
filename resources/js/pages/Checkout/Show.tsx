import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { OfferBanner } from '@/components/OfferBanner';
import { PriceTag } from '@/components/PriceTag';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PublicLayout } from '@/layouts/PublicLayout';
import { dateLabel, money, moneyExact } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { CheckoutPageProps } from '@/types';

export default function CheckoutShow({ package: item, guest, blocked, account, prefill }: CheckoutPageProps) {
    const firstDeparture = item.departures[0];
    const form = useForm({
        package_id: item.id,
        tour_id: prefill.travel_date ? '' : firstDeparture ? String(firstDeparture.id) : '',
        guests: prefill.guests,
        travel_date: prefill.travel_date ?? firstDeparture?.departs_on ?? '',
        payment_method: 'card',
        notes: '',
        activity_ids: [] as number[],
        stay_id: null as number | null,
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/checkout');
    }

    const perGuest = item.pricing.has_active_offer ? item.pricing.discounted_price : item.pricing.base_price;
    const selectedActivities = item.activities.filter((activity) => form.data.activity_ids.includes(activity.id));
    const extrasPerGuest = selectedActivities.reduce((sum, activity) => sum + Number(activity.price), 0);
    const packageDue = Number(perGuest) * form.data.guests;
    const extrasDue = extrasPerGuest * form.data.guests;
    const due = packageDue + extrasDue;
    const stay = item.stays.find((row) => row.id === form.data.stay_id) ?? null;

    function toggleActivity(id: number) {
        form.setData(
            'activity_ids',
            form.data.activity_ids.includes(id) ? form.data.activity_ids.filter((value) => value !== id) : [...form.data.activity_ids, id],
        );
    }

    return (
        <PublicLayout>
            <Head title={`Book ${item.name}`} />
            <div className="bg-[var(--paper)]">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[0.9fr_1.1fr]">
                <aside className="space-y-4">
                    {item.pricing.has_active_offer && item.pricing.offer_label ? <OfferBanner label={item.pricing.offer_label} className="rounded-lg" /> : null}
                    {item.cover_url ? <img src={item.cover_url} alt="" className="aspect-[4/3] w-full rounded-2xl object-cover" /> : null}
                    <h1 className="font-display text-4xl">{item.name}</h1>
                    <PriceTag pricing={item.pricing} />
                    <p className="text-sm text-muted-foreground">
                        {money(perGuest)} per guest · {form.data.guests} guest{form.data.guests === 1 ? '' : 's'}
                        {extrasDue > 0 ? ` · add-ons ${moneyExact(extrasDue)}` : ''} · {moneyExact(due)} due now
                    </p>
                    {stay ? (
                        <p className="text-sm">
                            <Badge variant="good">{stay.discount_percent}% off through Waybound</Badge>
                            <span className="mt-2 block text-muted-foreground">The desk arranges {stay.discount_percent}% off {stay.name}. The room is not added to this bill.</span>
                        </p>
                    ) : null}
                </aside>
                <form onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-5">
                    {blocked ? <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">Sign in with a customer account to book. Driver and admin desks do not take trips.</p> : null}
                    <Field label="Departure" error={form.errors.tour_id}>
                        <Select
                            value={form.data.tour_id}
                            onChange={(event) => {
                                const tour = item.departures.find((departure) => String(departure.id) === event.target.value);
                                form.setData((data) => ({
                                    ...data,
                                    tour_id: event.target.value,
                                    travel_date: tour?.departs_on ?? data.travel_date,
                                }));
                            }}
                        >
                            <option value="">Choose a date myself</option>
                            {item.departures.map((departure) => (
                                <option key={departure.id} value={departure.id}>
                                    {departure.name} · {dateLabel(departure.departs_on)} · {departure.seats_left} seats
                                </option>
                            ))}
                        </Select>
                    </Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Guests" error={form.errors.guests}>
                            <Input type="number" min={1} max={item.max_guests} value={form.data.guests} onChange={(event) => form.setData('guests', Number(event.target.value))} />
                        </Field>
                        <Field label="Travel date" error={form.errors.travel_date}>
                            <Input type="date" value={form.data.travel_date} onChange={(event) => form.setData('travel_date', event.target.value)} required />
                        </Field>
                    </div>
                    {item.activities.length > 0 ? (
                        <fieldset className="space-y-2">
                            <legend className="text-sm font-medium">Add to the trip</legend>
                            <p className="text-sm text-muted-foreground">Each price is per guest and lands on the same bill.</p>
                            {form.errors.activity_ids ? <p className="text-sm text-red-600">{form.errors.activity_ids}</p> : null}
                            <div className="grid gap-2">
                                {item.activities.map((activity) => {
                                    const selected = form.data.activity_ids.includes(activity.id);

                                    return (
                                        <button
                                            key={activity.id}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => toggleActivity(activity.id)}
                                            className={cn('rounded-lg border px-3 py-3 text-left', selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40')}
                                        >
                                            <span className="flex items-start justify-between gap-3">
                                                <span className="font-medium">{activity.name}</span>
                                                <span className="shrink-0 text-sm">{moneyExact(activity.price)}</span>
                                            </span>
                                            <span className={cn('mt-1 block text-sm', selected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{activity.summary}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    ) : null}
                    {item.stays.length > 0 ? (
                        <fieldset className="space-y-2">
                            <legend className="text-sm font-medium">Hotel around the stay</legend>
                            <p className="text-sm text-muted-foreground">Book through Waybound and the desk arranges the discount. It is mentioned on the booking, not charged here.</p>
                            {form.errors.stay_id ? <p className="text-sm text-red-600">{form.errors.stay_id}</p> : null}
                            <div className="grid gap-2">
                                <button
                                    type="button"
                                    aria-pressed={form.data.stay_id === null}
                                    onClick={() => form.setData('stay_id', null)}
                                    className={cn('rounded-lg border px-3 py-3 text-left text-sm', form.data.stay_id === null ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40')}
                                >
                                    No hotel through the desk
                                </button>
                                {item.stays.map((row) => {
                                    const selected = form.data.stay_id === row.id;

                                    return (
                                        <button
                                            key={row.id}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => form.setData('stay_id', row.id)}
                                            className={cn('rounded-lg border px-3 py-3 text-left', selected ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary/40')}
                                        >
                                            <span className="flex flex-wrap items-center gap-2">
                                                <span className="font-medium">{row.name}</span>
                                                <span className={cn('rounded-full px-2 py-0.5 text-xs', selected ? 'bg-white/15' : 'bg-blue-100 text-blue-800')}>{row.discount_percent}% off</span>
                                            </span>
                                            <span className={cn('mt-1 block text-sm', selected ? 'text-primary-foreground/80' : 'text-muted-foreground')}>{row.summary}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>
                    ) : null}
                    <Field label="Payment" error={form.errors.payment_method}>
                        <Select value={form.data.payment_method} onChange={(event) => form.setData('payment_method', event.target.value)}>
                            <option value="card">Card</option>
                            <option value="bank">Bank transfer</option>
                        </Select>
                    </Field>
                    {guest ? (
                        <div className="space-y-4 border-t border-border pt-4">
                            <p className="text-sm font-medium">Create your account as you pay</p>
                            <Field label="Name" error={form.errors.name}>
                                <Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                            </Field>
                            <Field label="Email" error={form.errors.email}>
                                <Input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} />
                            </Field>
                            <Field label="Phone" error={form.errors.phone}>
                                <Input value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} />
                            </Field>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field label="Password" error={form.errors.password}>
                                    <Input type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} />
                                </Field>
                                <Field label="Confirm password" error={form.errors.password_confirmation}>
                                    <Input type="password" value={form.data.password_confirmation} onChange={(event) => form.setData('password_confirmation', event.target.value)} />
                                </Field>
                            </div>
                        </div>
                    ) : account ? (
                        <p className="text-sm text-muted-foreground">
                            Booking as {account.name} · {account.email}
                        </p>
                    ) : null}
                    <Field label="Notes" error={form.errors.notes}>
                        <Textarea value={form.data.notes} onChange={(event) => form.setData('notes', event.target.value)} />
                    </Field>
                    <Button type="submit" disabled={form.processing || blocked}>
                        Pay and confirm
                    </Button>
                </form>
            </div>
            </div>
        </PublicLayout>
    );
}
