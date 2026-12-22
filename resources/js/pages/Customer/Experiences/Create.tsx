import { Head, useForm } from '@inertiajs/react';
import { useEffect, useState, type FormEvent } from 'react';
import { Field } from '@/components/Field';
import { StarRating } from '@/components/StarRating';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import { dateLabel } from '@/lib/format';
import type { CustomerExperienceCreateProps } from '@/types';

const maxBytes = 5 * 1024 * 1024;
const accepted = ['image/jpeg', 'image/png', 'image/webp'];

export default function CreateExperience({ bookings }: CustomerExperienceCreateProps) {
    const form = useForm<{ booking_id: string; rating: number; comment: string; photos: File[] }>({
        booking_id: bookings[0] ? String(bookings[0].id) : '',
        rating: 5,
        comment: '',
        photos: [],
    });
    const [clientError, setClientError] = useState<string | null>(null);
    const [previews, setPreviews] = useState<string[]>([]);

    useEffect(() => {
        const urls = form.data.photos.map((file) => URL.createObjectURL(file));
        setPreviews(urls);

        return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, [form.data.photos]);

    function addFiles(list: FileList | null) {
        const incoming = Array.from(list ?? []);
        const rejected = incoming.filter((file) => file.size > maxBytes || !accepted.includes(file.type));

        if (rejected.length > 0) {
            setClientError('Use JPG, PNG, or WebP files, each 5 MB or smaller.');
            return;
        }

        const next = [...form.data.photos, ...incoming];

        if (next.length > 15) {
            setClientError('A trip can hold 15 photos. Remove one before adding more.');
            form.setData('photos', next.slice(0, 15));
            return;
        }

        setClientError(null);
        form.setData('photos', next);
    }

    function removeAt(index: number) {
        form.setData(
            'photos',
            form.data.photos.filter((_, photoIndex) => photoIndex !== index),
        );
    }

    function submit(event: FormEvent) {
        event.preventDefault();

        if (form.data.photos.length < 10 || form.data.photos.length > 15) {
            setClientError('Add between 10 and 15 photos before sending.');
            return;
        }

        setClientError(null);
        form.post('/customer/experiences', { forceFormData: true });
    }

    return (
        <PanelLayout role="customer" title="Share the trip">
            <Head title="Share the trip" />
            {bookings.length === 0 ? (
                <p className="text-sm text-muted-foreground">Reviews open after the travel date, and only once per booking.</p>
            ) : (
                <form onSubmit={submit} className="max-w-2xl space-y-4">
                    <Field label="Trip" error={form.errors.booking_id}>
                        <Select value={form.data.booking_id} onChange={(event) => form.setData('booking_id', event.target.value)}>
                            {bookings.map((booking) => (
                                <option key={booking.id} value={booking.id}>
                                    {booking.reference} · {booking.package_name} · {dateLabel(booking.travel_date)}
                                </option>
                            ))}
                        </Select>
                    </Field>
                    <Field label="Rating" error={form.errors.rating}>
                        <StarRating value={form.data.rating} size="md" onChange={(value) => form.setData('rating', value)} />
                    </Field>
                    <Field label="What stayed with you" error={form.errors.comment}>
                        <Textarea value={form.data.comment} onChange={(event) => form.setData('comment', event.target.value)} />
                    </Field>
                    <Field label="Photos, 10 to 15" error={form.errors.photos}>
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={(event) => {
                                addFiles(event.target.files);
                                event.target.value = '';
                            }}
                        />
                    </Field>
                    <p className="text-sm text-muted-foreground">{form.data.photos.length} selected · each file 5 MB or smaller</p>
                    {clientError ? <p className="text-sm text-red-600">{clientError}</p> : null}
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                        {previews.map((preview, index) => (
                            <div key={preview} className="relative">
                                <img src={preview} alt="" className="aspect-square w-full rounded-md object-cover" />
                                <button type="button" className="absolute right-1 top-1 rounded bg-white/90 px-1.5 text-xs" onClick={() => removeAt(index)}>
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                    <Button type="submit" disabled={form.processing}>
                        Send for review
                    </Button>
                </form>
            )}
        </PanelLayout>
    );
}
