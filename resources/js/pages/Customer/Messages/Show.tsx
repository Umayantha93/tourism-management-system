import { Head } from '@inertiajs/react';
import { ThreadView } from '@/components/ThreadView';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { MessageShowProps } from '@/types';

export default function CustomerMessageShow({ threads, thread }: MessageShowProps) {
    return (
        <PanelLayout role="customer" title="Messages">
            <Head title={thread.subject} />
            <ThreadView threads={threads} thread={thread} indexHref="/customer/messages" replyUrl={`/customer/messages/${thread.id}`} />
        </PanelLayout>
    );
}
