import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', {
    variants: {
        variant: {
            default: 'bg-secondary text-secondary-foreground',
            offer: 'bg-red-600 text-white',
            good: 'bg-blue-100 text-blue-800',
            warn: 'bg-amber-100 text-amber-900',
            muted: 'bg-muted text-muted-foreground',
        },
    },
    defaultVariants: { variant: 'default' },
});

function Badge({ className, variant, ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
    return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge };
