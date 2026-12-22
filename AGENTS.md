# Agent notes

Read the matching doc before changing a module. The code is the source of truth; update the doc in the same change when a migration, route, Action, or Inertia prop changes.

| Before editing | Read |
|---|---|
| Stack, roles, folders | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Tables, offers, ledger | [docs/DATABASE.md](docs/DATABASE.md) |
| Routes or page props | [docs/ROUTES_AND_PROPS.md](docs/ROUTES_AND_PROPS.md) |
| What is built vs planned | [docs/FEATURES_AND_STATUS.md](docs/FEATURES_AND_STATUS.md) |
| Local run, env, seed logins | [docs/SETUP.md](docs/SETUP.md) |

Product constraints:

- Destinations and copy stay focused on Sri Lankan tourism.
- Customer prices and driver payouts stay in US dollars (`resources/js/lib/format.ts`, `App\Enums\OfferType`).
- UI color is blue. Do not introduce green or teal for buttons, flashes, or the primary theme. Offer banners stay red.
- Financial writes go through `app/Actions/` inside `DB::transaction()`.
- Public driver payloads stay limited to `Payload::driverPublic`.
- Flock serves the site. Do not run `php artisan serve`.
