# Features and status

Product focus: **Sri Lankan** destinations. Customer payments and driver payouts are **US dollars**. The interface uses blue, with red reserved for live offer banners.

Seeded places: Galle, Mirissa, Kandy, Ella, Sigiriya (`database/seeders/CatalogSeeder.php`).

## Public site

| Feature | Status |
|---|---|
| Home with locations, packages, approved experiences, and drivers | [Done] |
| Home hero, destination photographs, and a Book a trip calendar that opens checkout with the chosen date and guests | [Done] |
| Location galleries and past experiences | [Done] |
| Package cards and detail: red offer banner, struck original price, discounted USD price | [Done] |
| Package sights, optional add-ons with a per-guest charge, and nearby hotels with a site discount | [Done] |
| Location and package banners cycle more than one photograph; location cards do the same | [Done] |
| Public nav marks the current section in blue | [Done] |
| Public pages use the torn-paper travel layout, serif headlines, and local destination photographs | [Done] |
| Public drivers: photo, name, star rating only | [Done] |
| Guest checkout that registers a customer inside the booking transaction | [Done] |

## Admin panel `/admin`

| Feature | Status |
|---|---|
| CRUD for drivers, locations, packages, offers (percentage or fixed, date range) | [Done] |
| Package form: places around, priced add-ons, and hotels with a discount percent | [Done] |
| Location gallery: more than one photo per destination, shown on the public card | [Done] |
| Create tours, assign driver turns, update tour and turn status | [Done] |
| Completing a turn credits the driver ledger once | [Done] |
| Payment ledger, revenue summary, payout history, atomic payout | [Done] |
| Approve or hide reviews (rating applied once) | [Done] |
| Reply to customer messages | [Done] |

## Driver panel `/driver`

| Feature | Status |
|---|---|
| Wallet: balance, completed turns, upcoming turns, recent ledger | [Done] |
| Turns list | [Done] |
| Paginated ledger | [Done] |
| Sidebar ready for more items (`resources/js/layouts/nav.ts`) | [Done] |
| Availability | [Planned] |
| Live turn tracking | [Planned] |

Availability and Live tracking render in the sidebar with a "Soon" label. They are not routes.

## Customer panel `/customer`

| Feature | Status |
|---|---|
| Dashboard and bookings | [Done] |
| Message thread with admin | [Done] |
| Rate a completed trip (1–5), comment, upload 10–15 photos with preview and a 5 MB client and server limit | [Done] |
| Reviews stay `pending` until an admin approves or hides them | [Done] |

A booking can be reviewed when the customer owns it, the status is confirmed or completed, `travel_date` is today or earlier, and no experience exists yet (`Booking::canBeReviewedBy`).

## Open notes

- There is no separate currency column. Changing the display currency means `resources/js/lib/format.ts` and the `-$` banner in `App\Enums\OfferType`.
- Password reset tables exist. No reset screens exist.
- Mail uses the `log` mailer from `.env.example`. The app does not send booking email.
