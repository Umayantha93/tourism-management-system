import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PublicLayout } from '@/layouts/PublicLayout';

const demos = [
    ['Admin', 'nethmi.silva@waybound.test'],
    ['Driver', 'ayesha.fernando@waybound.test'],
    ['Customer', 'mira.chen@waybound.test'],
];

export default function Login() {
    const form = useForm({ email: '', password: '', remember: false });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/login');
    }

    return (
        <PublicLayout>
            <Head title="Sign in" />
            <div className="bg-[var(--paper)]">
            <form onSubmit={submit} className="mx-auto max-w-md space-y-4 px-4 py-12">
                <h1 className="font-display text-4xl">Sign in</h1>
                <Field label="Email" error={form.errors.email}>
                    <Input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} autoComplete="username" />
                </Field>
                <Field label="Password" error={form.errors.password}>
                    <Input type="password" value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} autoComplete="current-password" />
                </Field>
                <Button type="submit" disabled={form.processing}>
                    Continue
                </Button>
                <p className="text-sm text-muted-foreground">
                    New here? <Link href="/register">Create a customer account</Link>
                </p>
                <div className="rounded-lg border border-border bg-card p-4 text-sm">
                    <p className="font-medium">Seeded desks · password is password</p>
                    <ul className="mt-2 space-y-1 text-muted-foreground">
                        {demos.map(([role, email]) => (
                            <li key={email}>
                                {role} · {email}
                            </li>
                        ))}
                    </ul>
                </div>
            </form>
            </div>
        </PublicLayout>
    );
}
