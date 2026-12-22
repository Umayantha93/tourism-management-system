import { Head } from '@inertiajs/react';
import { ThreadView } from '@/components/ThreadView';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { MessageShowProps } from '@/types';

export default function AdminMessageShow({ threads, thread }: MessageShowProps) {
    return (
        <PanelLayout role="admin" title="Messages">
            <Head title={thread.subject} />
            <ThreadView threads={threads} thread={thread} indexHref="/admin/messages" replyUrl={`/admin/messages/${thread.id}`} />
        </PanelLayout>
    );
}
