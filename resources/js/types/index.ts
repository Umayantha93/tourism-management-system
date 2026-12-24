export type Role = 'admin' | 'driver' | 'customer';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: Role;
}

export interface SharedProps {
    auth: { user: AuthUser | null };
    flash: { success: string | null; error: string | null };
    [key: string]: unknown;
}

export interface PackagePrice {
    base_price: string;
    discount_amount: string;
    discounted_price: string;
    offer_id: number | null;
    offer_label: string | null;
    has_active_offer: boolean;
}

export interface PackageCardData {
    id: number;
    name: string;
    slug: string;
    summary: string;
    duration_days: number;
    max_guests: number;
    cover_url: string | null;
    frames: string[];
    location: { name: string; slug: string };
    pricing: PackagePrice;
}

export interface GalleryImage {
    id: number;
    url: string | null;
    caption?: string | null;
}

export interface Departure {
    id: number;
    name: string;
    departs_on: string;
    returns_on: string;
    seats_left: number;
}

export interface PackageSight {
    id: number;
    name: string;
    summary: string;
}

export interface PackageActivity {
    id: number;
    name: string;
    summary: string;
    price: string;
}

export interface PackageStay {
    id: number;
    name: string;
    summary: string;
    discount_percent: number;
}

export interface BookingExtra {
    name: string;
    price: string;
}

export interface PackageDetail extends PackageCardData {
    description: string;
    inclusions: string[];
    images: GalleryImage[];
    sights: PackageSight[];
    activities: PackageActivity[];
    stays: PackageStay[];
    departures: Departure[];
}

export interface LocationCard {
    id: number;
    name: string;
    slug: string;
    region: string;
    country: string;
    summary: string;
    cover_url: string | null;
    frames: string[];
}

export interface LocationDetail extends LocationCard {
    description: string;
    images: GalleryImage[];
}

export interface DriverCardData {
    id: number;
    name: string;
    photo_url: string | null;
    rating_avg: string;
    rating_count: number;
}

export interface DriverAccount extends DriverCardData {
    email: string;
    phone: string | null;
    bio: string | null;
    license_number: string | null;
    balance: string;
    is_active: boolean;
}

export interface ExperiencePhoto {
    id: number;
    url: string | null;
}

export interface ExperienceCard {
    id: number;
    rating: number;
    comment: string;
    author: string;
    status: 'pending' | 'approved' | 'hidden';
    photos: ExperiencePhoto[];
    package_name: string;
    location_name: string;
    created_at: string | null;
    booking_reference: string | null;
}

export interface LedgerEntry {
    id: number;
    type: 'credit' | 'payout';
    amount: string;
    balance_after: string;
    description: string;
    created_at: string | null;
    tour: string | null;
    driver_name: string | null;
}

export interface Page<T> {
    data: T[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

export interface BookingCard {
    id: number;
    reference: string;
    guests: number;
    travel_date: string;
    status: 'confirmed' | 'completed' | 'cancelled';
    original_price: string;
    discount_amount: string;
    total_price: string;
    offer_label: string | null;
    notes: string | null;
    extras: BookingExtra[];
    stay_name: string | null;
    stay_discount_percent: number | null;
    can_review: boolean;
    package: { name: string; slug: string; cover_url: string | null };
    tour: { name: string; departs_on: string } | null;
    payment: {
        amount: string;
        method: 'card' | 'bank';
        status: 'paid' | 'refunded';
        reference: string;
        paid_at: string | null;
    } | null;
}

export interface OfferRow {
    id: number;
    name: string;
    type: 'percentage' | 'fixed';
    value: string;
    label: string;
    starts_at: string;
    ends_at: string;
    is_active: boolean;
    is_current: boolean;
    package: { id: number; name: string };
}

export interface TourSummary {
    id: number;
    name: string;
    departs_on: string;
    returns_on: string;
    capacity: number;
    status: 'draft' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
    package_id: number;
    package_name: string;
    assignments_count: number;
    notes: string | null;
}

export interface AssignmentRow {
    id: number;
    label: string;
    starts_at: string;
    ends_at: string;
    status: 'assigned' | 'in_progress' | 'completed' | 'cancelled';
    payout_amount: string;
    credited_at: string | null;
    driver_id: number;
    driver_name: string;
    tour_name: string;
    package_name: string;
    notes: string | null;
}

export interface PaymentRow {
    id: number;
    amount: string;
    method: 'card' | 'bank';
    status: 'paid' | 'refunded';
    reference: string;
    paid_at: string | null;
    customer_name: string;
    booking_reference: string;
    package_name: string;
}

export interface ThreadSummary {
    id: number;
    subject: string;
    customer_name: string;
    last_message_at: string | null;
    unread_count: number;
}

export interface ThreadMessage {
    id: number;
    body: string;
    sender_name: string;
    mine: boolean;
    sent_at: string | null;
}

export interface Option {
    id: number;
    name: string;
}

export interface DriverOption extends Option {
    balance: string;
}

export interface AdminLocation extends LocationCard {
    description: string;
    is_published: boolean;
    image_count: number;
}

export interface AdminPackage {
    id: number;
    name: string;
    slug: string;
    summary: string;
    description: string;
    duration_days: number;
    base_price: string;
    max_guests: number;
    is_published: boolean;
    location_id: number;
    location_name: string;
    inclusions: string;
    cover_url: string | null;
    pricing: PackagePrice;
    sights: { name: string; summary: string }[];
    activities: { name: string; summary: string; price: string }[];
    stays: { name: string; summary: string; discount_percent: number }[];
}

export interface ReviewableBooking {
    id: number;
    reference: string;
    package_name: string;
    travel_date: string;
}

export interface HomePageProps {
    locations: LocationCard[];
    packages: PackageCardData[];
    experiences: ExperienceCard[];
    drivers: DriverCardData[];
}

export interface LocationsIndexProps {
    locations: LocationCard[];
}

export interface LocationShowProps {
    location: LocationDetail;
    packages: PackageCardData[];
    experiences: ExperienceCard[];
}

export interface PackagesIndexProps {
    packages: PackageCardData[];
}

export interface PackageShowProps {
    package: PackageDetail;
    experiences: ExperienceCard[];
}

export interface DriversIndexProps {
    drivers: DriverCardData[];
}

export interface CheckoutPageProps {
    package: PackageDetail;
    guest: boolean;
    blocked: boolean;
    account: { name: string; email: string } | null;
    prefill: { travel_date: string | null; guests: number };
}

export interface AdminDashboardProps {
    summary: {
        revenue: string;
        outstanding_balances: string;
        pending_reviews: number;
        upcoming_tours: number;
    };
    payments: PaymentRow[];
}

export interface AdminDriversProps {
    drivers: DriverAccount[];
}

export interface AdminLocationsProps {
    locations: AdminLocation[];
}

export interface AdminPackagesProps {
    packages: AdminPackage[];
    locations: Option[];
}

export interface AdminOffersProps {
    offers: OfferRow[];
    packages: Option[];
}

export interface AdminToursProps {
    tours: TourSummary[];
    packages: Option[];
}

export interface AdminTourShowProps {
    tour: TourSummary;
    assignments: AssignmentRow[];
    drivers: Option[];
    packages: Option[];
}

export interface AdminLedgerProps {
    summary: { revenue: string; outstanding_balances: string; payouts: string };
    payments: Page<PaymentRow>;
    payouts: LedgerEntry[];
    drivers: DriverOption[];
}

export interface AdminReviewsProps {
    experiences: Page<ExperienceCard>;
}

export interface MessagesIndexProps {
    threads: ThreadSummary[];
}

export interface MessageShowProps {
    threads: ThreadSummary[];
    thread: ThreadSummary & { messages: ThreadMessage[] };
}

export interface DriverDashboardProps {
    wallet: { balance: string; completed_turns: number; upcoming_turns: number };
    entries: LedgerEntry[];
}

export interface DriverTurnsProps {
    turns: AssignmentRow[];
}

export interface DriverLedgerProps {
    balance: string;
    entries: Page<LedgerEntry>;
}

export interface CustomerDashboardProps {
    bookings: BookingCard[];
    open_threads: number;
}

export interface CustomerBookingsProps {
    bookings: BookingCard[];
}

export interface CustomerExperiencesProps {
    experiences: ExperienceCard[];
}

export interface CustomerExperienceCreateProps {
    bookings: ReviewableBooking[];
}
