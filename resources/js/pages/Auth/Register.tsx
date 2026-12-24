import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';

export default function Register() {
    const form = useForm({ name: '', email: '', phone: '', password: '', password_confirmation: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/register');
    }

    return (
        <PublicLayout>
            <Head title="Create account" />
            <div className="bg-[var(--paper)]">
            <form onSubmit={submit} className="mx-auto max-w-md space-y-4 px-4 py-12">
                <h1 className="font-display text-4xl">Create a customer account</h1>
                <Field label="Name" error={form.errors.name}>
                    <Input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} />
                </Field>
                <Field label="Email" error={form.errors.email}>
                    <Input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} />
                </Field>
                <Field label="Phone" error={form.errors.phone}>
                    <Input value={form.data.phone} onChange={(event) => form.setData('phone', event.target.value)} />
                </Field>
                <Field label="Password" error={form.errors.password}>
                    <Input type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} />
                </Field>
                <Field label="Confirm password">
                    <Input type="password" value={form.data.password_confirmation} onChange={(event) => form.setData('password_confirmation', event.target.value)} />
                </Field>
                <Button type="submit" disabled={form.processing}>
                    Create account
                </Button>
                <p className="text-sm text-muted-foreground">
                    Already booked? <Link href="/login">Sign in</Link>
                </p>
            </form>
            </div>
        </PublicLayout>
    );
}
