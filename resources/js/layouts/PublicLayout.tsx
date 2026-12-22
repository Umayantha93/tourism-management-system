import { Link, usePage } from '@inertiajs/react';
import { Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { panelHome } from '@/layouts/nav';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types';

const links = [
    { href: '/locations', label: 'Locations' },
    { href: '/packages', label: 'Packages' },
    { href: '/drivers', label: 'Drivers' },
];

export function PublicLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();
    const { auth, flash } = page.props;
    const path = page.url.split('?')[0] ?? '/';
    const [open, setOpen] = useState(false);
    const home = auth.user ? panelHome(auth.user.role) : '/login';

    return (
        <div className="min-h-screen">
            <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                    <Link href="/" className="text-lg font-semibold tracking-tight">
                        Waybound
                    </Link>
                    <nav className="hidden items-center gap-2 text-sm md:flex">
                        {links.map((link) => {
                            const selected = isCurrent(link.href, path);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={selected ? 'page' : undefined}
                                    className={cn(
                                        'rounded-full px-3 py-1.5 transition-colors',
                                        selected ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Button asChild size="sm">
                            <Link href={home}>{auth.user ? 'Your desk' : 'Sign in'}</Link>
                        </Button>
                    </nav>
                    <button type="button" className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
                {open ? (
                    <div className="space-y-3 border-t border-border px-4 py-4 md:hidden">
                        {links.map((link) => {
                            const selected = isCurrent(link.href, path);

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={selected ? 'page' : undefined}
                                    className={cn('block rounded-full px-3 py-1.5 text-sm', selected ? 'bg-primary text-primary-foreground' : '')}
                                    onClick={() => setOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link href={home} className="block text-sm font-medium" onClick={() => setOpen(false)}>
                            {auth.user ? 'Your desk' : 'Sign in'}
                        </Link>
                    </div>
                ) : null}
            </header>
            {flash.success ? <p className="bg-blue-700 px-4 py-2 text-center text-sm text-white">{flash.success}</p> : null}
            <main>{children}</main>
            <footer className="mx-auto mt-16 max-w-6xl border-t border-border px-4 py-8 text-sm text-muted-foreground">
                Waybound · small-group journeys in Sri Lanka, priced in US dollars, with named drivers and a ledger that matches the booking.
            </footer>
        </div>
    );
}

function isCurrent(href: string, path: string): boolean {
    return path === href || path.startsWith(`${href}/`);
}
