import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { panelHome } from '@/layouts/nav';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

const links = [
    { href: '/locations', label: 'Destinations' },
    { href: '/packages', label: 'Packages' },
    { href: '/drivers', label: 'Drivers' },
    { href: '/#book-a-trip', label: 'Book a trip' },
];

export function PublicLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();
    const { auth, flash } = page.props;
    const path = page.url.split('?')[0] ?? '/';
    const overlay = path === '/';
    const [open, setOpen] = useState(false);
    const home = auth.user ? panelHome(auth.user.role) : '/login';

    return (
        <div className="min-h-screen">
            <header
                className={cn(
                    'z-40',
                    overlay ? 'absolute inset-x-0 top-0' : 'sticky top-0 border-b border-white/40 bg-[var(--paper)]/90 backdrop-blur',
                )}
            >
                <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
                    <Link href="/" className={cn('font-display text-2xl tracking-tight', overlay ? 'text-white' : 'text-foreground')}>
                        Waybound
                    </Link>
                    <nav className="hidden items-center gap-1 text-sm md:flex">
                        {links.map((link) => {
                            const selected = isCurrent(link.href, path);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={selected ? 'page' : undefined}
                                    className={cn(
                                        'rounded-full px-3 py-1.5 transition-colors',
                                        overlay
                                            ? selected
                                                ? 'bg-white/20 text-white'
                                                : 'text-white/85 hover:text-white'
                                            : selected
                                              ? 'bg-primary text-primary-foreground'
                                              : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link
                            href={home}
                            className={cn(
                                'ml-2 rounded-full px-4 py-2 text-sm font-medium',
                                overlay ? 'bg-white text-slate-900' : 'bg-primary text-primary-foreground',
                            )}
                        >
                            {auth.user ? 'Your desk' : 'Sign in'}
                        </Link>
                    </nav>
                    <button
                        type="button"
                        className={cn('md:hidden', overlay ? 'text-white' : 'text-foreground')}
                        onClick={() => setOpen((value) => !value)}
                        aria-label="Menu"
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
                {open ? (
                    <div className={cn('space-y-3 px-4 py-4 md:hidden', overlay ? 'bg-slate-950/70 text-white' : 'border-t border-border bg-[var(--paper)]')}>
                        {links.map((link) => (
                            <Link key={link.href} href={link.href} className="block rounded-full px-3 py-1.5 text-sm" onClick={() => setOpen(false)}>
                                {link.label}
                            </Link>
                        ))}
                        <Link href={home} className="block text-sm font-medium" onClick={() => setOpen(false)}>
                            {auth.user ? 'Your desk' : 'Sign in'}
                        </Link>
                    </div>
                ) : null}
            </header>
            {flash.success ? <p className="bg-blue-700 px-4 py-2 text-center text-sm text-white">{flash.success}</p> : null}
            <main>{children}</main>
            <footer className="bg-slate-950 px-4 py-10 text-sm text-white/70">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="font-display text-2xl text-white">Waybound</p>
                        <p className="mt-2 max-w-xl">Small-group journeys in Sri Lanka, priced in US dollars, with named drivers and a ledger that matches the booking.</p>
                    </div>
                    <p>Mirissa · Ella · Kandy · Galle · Sigiriya</p>
                </div>
            </footer>
        </div>
    );
}

function isCurrent(href: string, path: string): boolean {
    if (href.startsWith('/#')) {
        return false;
    }

    return path === href || path.startsWith(`${href}/`);
}
