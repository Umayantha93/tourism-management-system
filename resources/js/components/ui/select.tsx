import * as React from 'react';
import { cn } from '@/lib/utils';

function Select({ className, ...props }: React.ComponentProps<'select'>) {
    return (
        <select
            className={cn(
                'flex h-10 w-full rounded-md border border-input bg-card px-3 text-sm outline-none ring-ring focus-visible:ring-2',
                className,
            )}
            {...props}
        />
    );
}

export { Select };
