import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ArrowLink({
    href,
    children,
    tone = 'light',
    className,
}: {
    href: string;
    children: string;
    tone?: 'light' | 'dark' | 'blue';
    className?: string;
}) {
    return (
        <Link
            href={href}
            className={cn(
                'inline-flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition',
                tone === 'light' && 'bg-white text-slate-900 hover:bg-white/90',
                tone === 'dark' && 'bg-slate-950 text-white hover:bg-slate-800',
                tone === 'blue' && 'bg-primary text-primary-foreground hover:bg-primary/90',
                className,
            )}
        >
            {children}
            <span
                className={cn(
                    'flex size-8 items-center justify-center rounded-full',
                    tone === 'light' && 'bg-slate-950 text-white',
                    tone === 'dark' && 'bg-white text-slate-950',
                    tone === 'blue' && 'bg-white text-primary',
                )}
            >
                <ArrowRight className="size-4" />
            </span>
        </Link>
    );
}
