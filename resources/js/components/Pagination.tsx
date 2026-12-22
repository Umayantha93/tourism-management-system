import { Link } from '@inertiajs/react';
import type { Page } from '@/types';

export function Pagination({ page }: { page: Pick<Page<unknown>, 'current_page' | 'last_page' | 'prev_page_url' | 'next_page_url'> }) {
    if (page.last_page <= 1) {
        return null;
    }

    return (
        <div className="flex items-center justify-between text-sm">
            <p className="text-muted-foreground">
                Page {page.current_page} of {page.last_page}
            </p>
            <div className="flex gap-3">
                {page.prev_page_url ? <Link href={page.prev_page_url}>Previous</Link> : <span className="text-muted-foreground">Previous</span>}
                {page.next_page_url ? <Link href={page.next_page_url}>Next</Link> : <span className="text-muted-foreground">Next</span>}
            </div>
        </div>
    );
}
