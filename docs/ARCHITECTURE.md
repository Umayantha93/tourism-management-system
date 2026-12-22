# Architecture

Waybound is a Sri Lanka tourism booking desk. Package prices and driver payouts are stored as decimal amounts and shown in **US dollars**.

## Stack

| Layer | Version in this repo | Where |
|---|---|---|
| PHP | `^8.3` | `composer.json` |
| Laravel | `^13.17` | `composer.json` |
| Inertia Laravel | `^3.0` | `composer.json` |
| React | `^19.3.1` | `package.json` |
| Inertia React | `^3.12.0` | `package.json` |
| TypeScript | `^7.1.2` | `package.json` |
| Tailwind CSS | `^4.0.0` | `package.json`, `resources/css/app.css` |
| UI | shadcn-style primitives (button, card, input, badge, table, select) | `resources/js/components/ui/` |
| Font | Instrument Sans | `vite.config.js` |

The Inertia root view is `resources/views/app.blade.php`. The client entry is `resources/js/app.tsx`. Page files live in `resources/js/pages/` (lowercase).

UI color is blue (`--primary` in `resources/css/app.css`). Offer banners stay red (`OfferBanner`, badge variant `offer`). Success flashes use `bg-blue-700`.

## Roles

`App\Enums\UserRole`: `admin`, `driver`, `customer`. Stored on `users.role` (default `customer`).

| Role | Home | Enforced by |
|---|---|---|
| Guest | Public catalog and checkout | `guest` on login/register |
| Customer | `/customer` | `auth` + `role:customer` |
| Driver | `/driver` | `auth` + `role:driver` |
| Admin | `/admin` | `auth` + `role:admin` |

Middleware alias `role` is `App\Http\Middleware\EnsureUserRole` (`bootstrap/app.php`). A signed-in user with the wrong role gets **403**. Guests hitting a panel are redirected to `login`. Signed-in users hitting guest auth routes go to their role home.

## Policies

Policies are auto-discovered. Admin CRUD policies use `App\Policies\Concerns\ManagesAsAdmin` (`viewAny`, `view`, `create`, `update`, `delete` are admin-only).

| Policy | Extra rules |
|---|---|
| `DriverPolicy` | `viewWallet`: admin, or the driver who owns the row |
| `BookingPolicy` | `viewAny`: customer or admin. `view`: owner or admin. `review`: `Booking::canBeReviewedBy` |
| `PaymentPolicy` | `viewAny`: admin. `view`: payer or admin |
| `ExperiencePolicy` | `viewAny`: admin or customer. `moderate`: admin |
| `MessageThreadPolicy` | `create`: customer. `view` / `reply`: admin or the thread's customer |
| `TourAssignmentPolicy` | `view`: admin or the assigned driver. `update`: admin |
| `LocationPolicy`, `PackagePolicy`, `OfferPolicy`, `TourPolicy` | Admin CRUD only |

## Folders

| Path | Role |
|---|---|
| `app/Actions/` | State changes: pricing, booking, payouts, credits, experiences, messages, admin saves |
| `app/Http/Requests/` | Validation. Controllers stay thin |
| `app/Http/Controllers/Web/` | Public pages |
| `app/Http/Controllers/Admin/`, `Driver/`, `Customer/`, `Auth/` | Role panels |
| `app/Support/Payload.php` | Arrays passed to Inertia |
| `app/Support/Money.php` | Decimal math (bcmath) |
| `resources/js/types/index.ts` | One interface per page prop bag. No `any` |
| `resources/js/pages/` | Inertia page components. Names match `Inertia::render` |
| `resources/js/layouts/nav.ts` | Sidebar items, including driver items marked `soon` |

Multi-table money writes use `DB::transaction()` and `lockForUpdate()`: `CreateBookingWithRegistration`, `RecordDriverPayout`, `CreditDriverForTurn`, `StoreCustomerExperience`.

Shared Inertia props (`HandleInertiaRequests`): `auth.user` (`id`, `name`, `email`, `role`) and `flash.success` / `flash.error`.

See [ROUTES_AND_PROPS.md](ROUTES_AND_PROPS.md), [DATABASE.md](DATABASE.md), and [SETUP.md](SETUP.md).
