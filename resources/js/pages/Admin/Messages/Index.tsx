import { Head } from '@inertiajs/react';
import { ThreadView } from '@/components/ThreadView';
import { PanelLayout } from '@/layouts/PanelLayout';
import type { MessagesIndexProps } from '@/types';

export default function AdminMessages({ threads }: MessagesIndexProps) {
    return (
        <PanelLayout role="admin" title="Messages">
            <Head title="Messages" />
            <ThreadView threads={threads} indexHref="/admin/messages" />
        </PanelLayout>
    );
}
