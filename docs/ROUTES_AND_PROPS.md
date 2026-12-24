# Routes and props

Source: `routes/web.php` and `Inertia::render` calls. Page files are `resources/js/pages/{name}.tsx`. Contracts are `resources/js/types/index.ts`.

Every response also receives shared props: `auth.user` (`id`, `name`, `email`, `role` or `null`) and `flash.success` / `flash.error`.

Health check `GET /up` is registered in `bootstrap/app.php` and does not render Inertia.

## Public

| Method | URI | Name | Handler | Page | Props |
|---|---|---|---|---|---|
| GET | `/` | `home` | `Web\HomeController` | `Home` | `HomePageProps` (`locations`, `packages`, `experiences`, `drivers`) |
| GET | `/locations` | `locations.index` | `Web\LocationController@index` | `Locations/Index` | `locations: LocationCard[]` |
| GET | `/locations/{location:slug}` | `locations.show` | `Web\LocationController@show` | `Locations/Show` | `location`, `packages`, `experiences` |
| GET | `/packages` | `packages.index` | `Web\PackageController@index` | `Packages/Index` | `packages: PackageCardData[]` |
| GET | `/packages/{package:slug}` | `packages.show` | `Web\PackageController@show` | `Packages/Show` | `package`, `experiences` |
| GET | `/packages/{package:slug}/checkout` | `checkout.show` | `Web\CheckoutController@create` | `Checkout/Show` | `package`, `guest`, `blocked`, `account`, `prefill` |
| POST | `/checkout` | `checkout.store` | `Web\CheckoutController@store` | redirect | `StoreBookingRequest` |
| GET | `/drivers` | `drivers.index` | `Web\DriverDirectoryController` | `Drivers/Index` | `drivers: DriverCardData[]` |

`DriverCardData` is only `id`, `name`, `photo_url`, `rating_avg`, `rating_count` (`Payload::driverPublic`). Email, phone, license, bio, and balance are absent. Admin lists use `DriverAccount` (`Payload::driverAccount`).

`LocationCard` includes `frames` (cover plus gallery URLs). `PackageCardData` includes `frames` the same way, plus `max_guests`. Checkout accepts optional `travel_date` and `guests` query values and returns them as `prefill`. `PackageDetail` also includes `sights`, `activities` (`price` is USD per guest), and `stays` (`discount_percent`). Checkout posts `activity_ids` and `stay_id`. Selected activities are added to `total_price`. The stay is stored as `stay_name` and `stay_discount_percent` on the booking and is not charged on that bill. `BookingCard` returns `extras`, `stay_name`, and `stay_discount_percent`.

`AdminPackage` includes `sights`, `activities`, and `stays` so the edit form can reload them. `AdminLocation` includes `frames` for the photos already on that destination.

## Auth

`guest` middleware, except logout.

| Method | URI | Name | Handler | Page |
|---|---|---|---|---|
| GET | `/login` | `login` | `Auth\SessionController@create` | `Auth/Login` |
| POST | `/login` | | `Auth\SessionController@store` | redirect. `throttle:10,1` |
| GET | `/register` | `register` | `Auth\RegistrationController@create` | `Auth/Register` |
| POST | `/register` | | `Auth\RegistrationController@store` | redirect. Always creates `customer` |
| POST | `/logout` | `logout` | `Auth\SessionController@destroy` | `auth` |

Auth pages take no page-specific props.

## Customer

Middleware: `auth`, `role:customer`. Prefix `/customer`, names `customer.*`.

| Method | URI | Name | Handler | Page | Props |
|---|---|---|---|---|---|
| GET | `/customer` | `dashboard` | `Customer\DashboardController` | `Customer/Dashboard` | `bookings`, `open_threads` |
| GET | `/customer/bookings` | `bookings` | `Customer\BookingController@index` | `Customer/Bookings` | `bookings` |
| GET | `/customer/messages` | `messages.index` | `Customer\MessageController@index` | `Customer/Messages/Index` | `threads` |
| POST | `/customer/messages` | `messages.store` | `Customer\MessageController@store` | redirect | |
| GET | `/customer/messages/{thread}` | `messages.show` | `Customer\MessageController@show` | `Customer/Messages/Show` | `threads`, `thread` |
| POST | `/customer/messages/{thread}` | `messages.reply` | `Customer\MessageController@reply` | redirect | |
| GET | `/customer/experiences` | `experiences.index` | `Customer\ExperienceController@index` | `Customer/Experiences/Index` | `experiences` |
| GET | `/customer/experiences/create` | `experiences.create` | `Customer\ExperienceController@create` | `Customer/Experiences/Create` | `bookings: ReviewableBooking[]` |
| POST | `/customer/experiences` | `experiences.store` | `Customer\ExperienceController@store` | redirect | 10–15 images, each max 5120 KB |

## Driver

Middleware: `auth`, `role:driver`. Prefix `/driver`, names `driver.*`.

| Method | URI | Name | Handler | Page | Props |
|---|---|---|---|---|---|
| GET | `/driver` | `dashboard` | `Driver\DashboardController` | `Driver/Dashboard` | `wallet`, `entries` |
| GET | `/driver/turns` | `turns` | `Driver\TurnController` | `Driver/Turns` | `turns` |
| GET | `/driver/ledger` | `ledger` | `Driver\LedgerController` | `Driver/Ledger` | `balance`, `entries` (paginated) |

`resources/js/layouts/nav.ts` also lists **Availability** and **Live tracking** with `soon: true`. They have no `href` and no route.

## Admin

Middleware: `auth`, `role:admin`. Prefix `/admin`, names `admin.*`.

File creates and updates are **POST** (uploads use `forceFormData`). Deletes are `DELETE`.

| Method | URI | Name | Handler | Page |
|---|---|---|---|---|
| GET | `/admin` | `dashboard` | `Admin\DashboardController` | `Admin/Dashboard` |
| GET | `/admin/drivers` | `drivers.index` | `Admin\DriverController@index` | `Admin/Drivers/Index` |
| POST | `/admin/drivers` | `drivers.store` | `store` | |
| POST | `/admin/drivers/{driver}` | `drivers.update` | `update` | |
| DELETE | `/admin/drivers/{driver}` | `drivers.destroy` | `destroy` | |
| GET | `/admin/locations` | `locations.index` | `Admin\LocationController@index` | `Admin/Locations/Index` |
| POST | `/admin/locations` | `locations.store` | `store` | |
| POST | `/admin/locations/{location}` | `locations.update` | `update` | id binding |
| DELETE | `/admin/locations/{location}` | `locations.destroy` | `destroy` | |
| GET | `/admin/packages` | `packages.index` | `Admin\PackageController@index` | `Admin/Packages/Index` |
| POST | `/admin/packages` | `packages.store` | `store` | |
| POST | `/admin/packages/{package}` | `packages.update` | `update` | id binding |
| DELETE | `/admin/packages/{package}` | `packages.destroy` | `destroy` | |
| GET | `/admin/offers` | `offers.index` | `Admin\OfferController@index` | `Admin/Offers/Index` |
| POST | `/admin/offers` | `offers.store` | `store` | |
| POST | `/admin/offers/{offer}` | `offers.update` | `update` | |
| DELETE | `/admin/offers/{offer}` | `offers.destroy` | `destroy` | |
| GET | `/admin/tours` | `tours.index` | `Admin\TourController@index` | `Admin/Tours/Index` |
| POST | `/admin/tours` | `tours.store` | `store` | |
| GET | `/admin/tours/{tour}` | `tours.show` | `show` | `Admin/Tours/Show` |
| POST | `/admin/tours/{tour}` | `tours.update` | `update` | |
| DELETE | `/admin/tours/{tour}` | `tours.destroy` | `destroy` | |
| POST | `/admin/tours/{tour}/turns` | `tours.assign` | `assign` | |
| POST | `/admin/turns/{assignment}` | `turns.update` | `updateTurn` | |
| GET | `/admin/ledger` | `ledger.index` | `Admin\LedgerController@index` | `Admin/Ledger/Index` |
| POST | `/admin/payouts` | `payouts.store` | `store` | |
| GET | `/admin/reviews` | `reviews.index` | `Admin\ReviewController@index` | `Admin/Reviews/Index` |
| POST | `/admin/reviews/{experience}` | `reviews.update` | `update` | |
| GET | `/admin/messages` | `messages.index` | `Admin\MessageController@index` | `Admin/Messages/Index` |
| GET | `/admin/messages/{thread}` | `messages.show` | `show` | `Admin/Messages/Show` |
| POST | `/admin/messages/{thread}` | `messages.reply` | `reply` | |

### Admin page props

| Page | Interface | Fields |
|---|---|---|
| Dashboard | `AdminDashboardProps` | `summary.revenue`, `outstanding_balances`, `pending_reviews`, `upcoming_tours`, `payments` |
| Drivers | `AdminDriversProps` | `drivers: DriverAccount[]` |
| Locations | `AdminLocationsProps` | `locations: AdminLocation[]` |
| Packages | `AdminPackagesProps` | `packages`, `locations: Option[]` |
| Offers | `AdminOffersProps` | `offers`, `packages: Option[]` |
| Tours | `AdminToursProps` | `tours`, `packages` |
| Tour show | `AdminTourShowProps` | `tour`, `assignments`, `drivers`, `packages` |
| Ledger | `AdminLedgerProps` | `summary` (`revenue`, `outstanding_balances`, `payouts`), `payments` page, `payouts`, `drivers: DriverOption[]` (includes `balance`) |
| Reviews | `AdminReviewsProps` | `experiences` page |
| Messages | `MessagesIndexProps` / `MessageShowProps` | shared with the customer thread pages |

Price objects use `PackagePrice`: `base_price`, `discount_amount`, `discounted_price`, `offer_id`, `offer_label`, `has_active_offer`. Amount strings are USD. See [DATABASE.md](DATABASE.md).
