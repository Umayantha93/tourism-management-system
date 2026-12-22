import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field } from '@/components/Field';
import { ThreadView } from '@/components/ThreadView';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { MessagesIndexProps } from '@/types';

export default function CustomerMessagesIndex({ threads }: MessagesIndexProps) {
    const form = useForm({ subject: '', body: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/customer/messages');
    }

    return (
        <PanelLayout role="customer" title="Messages">
            <Head title="Messages" />
            <form onSubmit={submit} className="grid gap-3 rounded-xl border border-border bg-card p-4">
                <Field label="Subject" error={form.errors.subject}>
                    <Input value={form.data.subject} onChange={(event) => form.setData('subject', event.target.value)} />
                </Field>
                <Field label="Message" error={form.errors.body}>
                    <Textarea value={form.data.body} onChange={(event) => form.setData('body', event.target.value)} />
                </Field>
                <Button type="submit" disabled={form.processing}>
                    Start a conversation
                </Button>
            </form>
            <ThreadView threads={threads} indexHref="/customer/messages" />
        </PanelLayout>
    );
}
