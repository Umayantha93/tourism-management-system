# Database

Schema is taken from `database/migrations/`. Money columns are `decimal(12,2)` with no currency column. The app treats those amounts as **US dollars** (`resources/js/lib/format.ts`, fixed-offer banners in `App\Enums\OfferType`).

Framework tables `cache`, `cache_locks`, `jobs`, `job_batches`, and `failed_jobs` exist for Laravel's cache and queue. They are not part of the booking model.

## Tables

### `users`

| Column | Type | Notes |
|---|---|---|
| `id` | bigint PK | |
| `name` | string | |
| `email` | string | unique |
| `phone` | string, nullable | added in `2026_12_18_100000` |
| `email_verified_at` | timestamp, nullable | |
| `password` | string | hashed cast on `User` |
| `role` | string, default `customer` | `admin`, `driver`, `customer` |
| `remember_token` | string, nullable | |
| `created_at`, `updated_at` | timestamps | |

### `password_reset_tokens`

`email` PK, `token`, `created_at` nullable. No reset UI is wired.

### `sessions`

`id` PK, `user_id` nullable + index, `ip_address` (45), `user_agent`, `payload`, `last_activity` index.

### `locations`

| Column | Type | Notes |
|---|---|---|
| `id` | bigint PK | |
| `name` | string | |
| `slug` | string | unique. Public binding `{location:slug}` |
| `region`, `country` | string | Seeded country is `Sri Lanka` |
| `summary` | string | |
| `description` | text | |
| `cover_image` | string, nullable | URL or storage path |
| `is_published` | boolean, default true | Unpublished locations 404 on the public show page |
| timestamps | | |

### `location_images`

`location_id` FK → `locations` **cascade**, `path`, `caption` nullable, `sort_order` unsigned smallint default 0.

### `drivers`

| Column | Type | Notes |
|---|---|---|
| `user_id` | FK → `users` | unique, **cascade** |
| `photo_path` | string, nullable | |
| `bio`, `license_number` | nullable | Not sent on the public driver card |
| `balance` | decimal(12,2), default 0 | USD. Updated only inside payout/credit transactions |
| `rating_avg` | decimal(3,2), default 0 | |
| `rating_count` | unsigned int, default 0 | |
| `is_active` | boolean, default true | |

### `packages`

`location_id` FK → `locations` **restrict**. `name`, `slug` unique, `summary`, `description`, `duration_days` unsigned smallint, `base_price` decimal(12,2) USD, `cover_image` nullable, `inclusions` json nullable, `max_guests` unsigned smallint, `is_published` boolean default true.

### `package_images`

`package_id` FK → `packages` **cascade**, `path`, `sort_order` default 0.

### `package_sights`

Places around the package. `package_id` FK → `packages` **cascade**, `name`, `summary`, `sort_order` default 0.

### `package_activities`

Optional add-ons a guest can include at checkout. `package_id` FK → `packages` **cascade**, `name`, `summary`, `price` decimal(12,2) USD per guest, `sort_order` default 0.

### `package_stays`

Hotels near the trip. `package_id` FK → `packages` **cascade**, `name`, `summary`, `discount_percent` unsigned tinyint, `sort_order` default 0. The percent is arranged by the desk when the guest books the room through the site. It is not subtracted from the package price.

### `offers`

`package_id` FK → `packages` **cascade**. `name`, `type` (`percentage` or `fixed`), `value` decimal(12,2), `starts_at`, `ends_at`, `is_active` boolean default true.

Index: `(is_active, starts_at, ends_at)`.

### `tours`

`package_id` FK → `packages` **restrict**. `name`, `departs_on`, `returns_on`, `capacity` unsigned smallint, `status` indexed, `notes` nullable.

### `tour_assignments`

`tour_id` FK → `tours` **cascade**. `driver_id` FK → `drivers` **restrict**. `label`, `starts_at`, `ends_at`, `status` indexed, `payout_amount` decimal(12,2) USD, `credited_at` nullable, `notes` nullable.

### `bookings`

| Column | Type | Notes |
|---|---|---|
| `reference` | string | unique |
| `user_id` | FK → `users` | **restrict** |
| `package_id` | FK → `packages` | **restrict** |
| `tour_id` | FK → `tours` | nullable, **null on delete** |
| `offer_id` | FK → `offers` | nullable, **null on delete** |
| `offer_label` | string, nullable | Snapshot of the banner, e.g. `20% OFF` |
| `guests` | unsigned smallint | |
| `travel_date` | date | Taken from the tour when a tour is chosen |
| `original_price`, `discount_amount`, `total_price` | decimal(12,2) | USD, per the quote at booking time |
| `status` | string | indexed |
| `notes` | text, nullable | |
| `extras` | json, nullable | Snapshot of selected add-ons: `name`, `price` (USD per guest) |
| `stay_name` | string, nullable | Hotel chosen at checkout |
| `stay_discount_percent` | unsigned tinyint, nullable | Discount the desk arranges on that stay |

### `payments`

`booking_id` FK → `bookings` **cascade**. `user_id` FK → `users` **restrict**. `amount` decimal(12,2) USD, `method`, `status` indexed, `reference` unique, `paid_at` nullable.

### `driver_ledger_entries`

`driver_id` FK → `drivers` **restrict**. `tour_assignment_id` FK → `tour_assignments` nullable, **null on delete**. `type` indexed (`credit` or `payout`), `amount`, `balance_after` decimal(12,2) USD, `description`, `recorded_by` FK → `users` nullable, **null on delete**.

### `experiences`

`user_id` **restrict**, `booking_id` unique **cascade**, `package_id` **restrict**, `location_id` **restrict**. `rating` unsigned tinyint, `comment` text, `status` indexed (`pending`, `approved`, `hidden`), `rating_applied` boolean default false.

### `experience_photos`

`experience_id` FK → `experiences` **cascade**, `path`, `sort_order` default 0.

There is no `experience_images` table. The 10–15 photo cap is application validation (`StoreExperienceRequest` and `StoreCustomerExperience`), not a database check.

### `message_threads`

`customer_id` FK → `users` **restrict**, `subject`, `last_message_at` nullable.

### `messages`

`message_thread_id` FK → `message_threads` **cascade**. `sender_id` FK → `users` **restrict**. `body` text, `read_at` nullable.

## Relationships

- A package belongs to one location and has many offers, images, sights, activities, stays, tours, and bookings.
- Selected activities are priced per guest and added to `total_price` after the offer. The hotel discount is stored on the booking and is not part of `total_price`.
- The best **active** offer (largest discount, `is_active` and `now` inside `starts_at`/`ends_at`) drives `discount_amount`, `discounted_price`, `offer_label`, and `has_active_offer` on `Package`.
- A tour has many assignments (turns). Completing a turn writes one ledger **credit** and sets `credited_at`.
- A booking has one payment and at most one experience.
- Approving an experience increments `rating_avg` / `rating_count` on the tour's drivers. Hiding reverses that when `rating_applied` is true (`ModerateExperience`).

## Money rules

Implemented in `app/Actions/CalculatePackagePrice.php`:

- Percentage discount = `base_price * value / 100`. Banner: `20% OFF`.
- Fixed discount = `value` dollars. Banner: `-$50 OFF`.
- Discount never exceeds the base price (`Money::min`).
- If several offers are active, the largest discount wins.
- Checkout multiplies the discounted unit price by `guests` inside `CreateBookingWithRegistration`.

Ledger (`CreditDriverForTurn`, `RecordDriverPayout`):

- Credit locks the assignment and the driver, adds `payout_amount` to `drivers.balance`, inserts a `credit` row, sets `credited_at`. A second completion does not credit again.
- Payout locks the driver, rejects amounts above the balance, subtracts, and inserts a `payout` row with `balance_after`.
- A credited turn cannot change status (`UpdateTurnStatus`).
