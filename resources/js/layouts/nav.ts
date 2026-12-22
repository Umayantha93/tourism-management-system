import { CalendarClock, Compass, Inbox, Landmark, MapPinned, MessageSquare, Radio, Route, Star, Ticket, Users, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Role } from '@/types';

export interface NavItem {
    label: string;
    href?: string;
    icon: LucideIcon;
    soon?: boolean;
}

export const navigation: Record<Role, NavItem[]> = {
    admin: [
        { label: 'Overview', href: '/admin', icon: Landmark },
        { label: 'Drivers', href: '/admin/drivers', icon: Users },
        { label: 'Locations', href: '/admin/locations', icon: MapPinned },
        { label: 'Packages', href: '/admin/packages', icon: Compass },
        { label: 'Offers', href: '/admin/offers', icon: Ticket },
        { label: 'Tours', href: '/admin/tours', icon: Route },
        { label: 'Ledger', href: '/admin/ledger', icon: Wallet },
        { label: 'Reviews', href: '/admin/reviews', icon: Star },
        { label: 'Messages', href: '/admin/messages', icon: Inbox },
    ],
    driver: [
        { label: 'Wallet', href: '/driver', icon: Wallet },
        { label: 'Turns', href: '/driver/turns', icon: Route },
        { label: 'Ledger', href: '/driver/ledger', icon: Landmark },
        { label: 'Availability', icon: CalendarClock, soon: true },
        { label: 'Live tracking', icon: Radio, soon: true },
    ],
    customer: [
        { label: 'Overview', href: '/customer', icon: Compass },
        { label: 'Bookings', href: '/customer/bookings', icon: Ticket },
        { label: 'Messages', href: '/customer/messages', icon: MessageSquare },
        { label: 'Experiences', href: '/customer/experiences', icon: Star },
    ],
};

export function panelHome(role: Role): string {
    if (role === 'admin') {
        return '/admin';
    }

    if (role === 'driver') {
        return '/driver';
    }

    return '/customer';
}
