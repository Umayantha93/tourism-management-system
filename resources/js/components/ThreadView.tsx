import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { dateLabel } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { ThreadSummary, ThreadMessage } from '@/types';

export function ThreadView({
    threads,
    thread,
    indexHref,
    replyUrl,
}: {
    threads: ThreadSummary[];
    thread?: (ThreadSummary & { messages: ThreadMessage[] }) | null;
    indexHref: string;
    replyUrl?: string;
}) {
    const form = useForm({ body: '' });

    function submit(event: FormEvent) {
        event.preventDefault();
        if (!replyUrl) {
            return;
        }

        form.post(replyUrl, { onSuccess: () => form.reset('body') });
    }

    return (
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
            <aside className="space-y-2">
                {threads.map((item) => (
                    <Link key={item.id} href={`${indexHref}/${item.id}`} className={cn('block rounded-lg border border-border px-3 py-2 text-sm', thread?.id === item.id && 'border-primary')}>
                        <p className="font-medium">{item.subject}</p>
                        <p className="text-xs text-muted-foreground">
                            {item.customer_name} · {dateLabel(item.last_message_at)}
                            {item.unread_count > 0 ? ` · ${item.unread_count} new` : ''}
                        </p>
                    </Link>
                ))}
                {threads.length === 0 ? <p className="text-sm text-muted-foreground">No messages yet.</p> : null}
            </aside>
            {thread ? (
                <section className="space-y-4 rounded-xl border border-border bg-card p-4">
                    <h2 className="text-lg font-semibold">{thread.subject}</h2>
                    <div className="space-y-3">
                        {thread.messages.map((message) => (
                            <div key={message.id} className={cn('max-w-[80%] rounded-lg px-3 py-2 text-sm', message.mine ? 'ml-auto bg-primary text-primary-foreground' : 'bg-muted')}>
                                <p className="text-xs opacity-70">{message.sender_name}</p>
                                <p className="whitespace-pre-wrap">{message.body}</p>
                            </div>
                        ))}
                    </div>
                    {replyUrl ? (
                        <form onSubmit={submit} className="space-y-3">
                            <Textarea value={form.data.body} onChange={(event) => form.setData('body', event.target.value)} placeholder="Write a reply" />
                            {form.errors.body ? <p className="text-xs text-red-600">{form.errors.body}</p> : null}
                            <Button type="submit" disabled={form.processing}>
                                Send
                            </Button>
                        </form>
                    ) : null}
                </section>
            ) : (
                <p className="text-sm text-muted-foreground">Open a thread to read it.</p>
            )}
        </div>
    );
}
