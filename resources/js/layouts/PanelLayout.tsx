import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { navigation } from '@/layouts/nav';
import { cn } from '@/lib/utils';
import type { Role, SharedProps } from '@/types';

export function PanelLayout({ role, title, children }: { role: Role; title: string; children: ReactNode }) {
    const page = usePage<SharedProps>();
    const path = page.url.split('?')[0] ?? '/';
    const items = navigation[role];
    const messages = Object.values(page.props.errors).flatMap((value) => (typeof value === 'string' ? [value] : []));

    return (
        <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
            <aside className="border-b border-border bg-card md:min-h-screen md:border-b-0 md:border-r">
                <div className="flex items-center justify-between px-4 py-4">
                    <Link href="/" className="font-semibold tracking-tight">
                        Waybound
                    </Link>
                    <Link href="/logout" method="post" as="button" className="text-xs text-muted-foreground">
                        Sign out
                    </Link>
                </div>
                <nav className="flex gap-2 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:px-3 md:pb-6">
                    {items.map((item) => {
                        const Icon = item.icon;
                        const active = item.href ? isActive(item.href, path) : false;

                        if (item.soon || !item.href) {
                            return (
                                <div key={item.label} className="flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground">
                                    <Icon className="size-4" />
                                    <span>{item.label}</span>
                                    <span className="text-[10px] uppercase tracking-wide">Soon</span>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm',
                                    active ? 'bg-primary text-primary-foreground' : 'hover:bg-accent',
                                )}
                            >
                                <Icon className="size-4" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>
            <div>
                {page.props.flash.success ? <p className="bg-blue-700 px-4 py-2 text-sm text-white">{page.props.flash.success}</p> : null}
                {messages.length > 0 ? (
                    <div className="bg-red-50 px-4 py-2 text-sm text-red-700">
                        {messages.map((message) => (
                            <p key={message}>{message}</p>
                        ))}
                    </div>
                ) : null}
                <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
                    <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                    {children}
                </div>
            </div>
        </div>
    );
}

function isActive(href: string, path: string): boolean {
    if (href === '/admin' || href === '/driver' || href === '/customer') {
        return path === href;
    }

    return path === href || path.startsWith(`${href}/`);
}
