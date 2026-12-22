# Setup

Local app: [http://tourism-platform.test](http://tourism-platform.test) (Flock). Do not start `php artisan serve` while Flock is serving this project.

## Install

```bash
cd tourism-platform
composer install
cp .env.example .env   # skip if .env already exists
php artisan key:generate
touch database/database.sqlite
php artisan migrate:fresh --seed
php artisan storage:link
npm install
npm run build
```

`npm run dev` is only needed while editing the frontend. Flock serves PHP.

## Environment

Keys below are the ones in `.env.example` that this app actually reads. There is **no** media-limit environment variable. Photo rules live in `app/Http/Requests/Customer/StoreExperienceRequest.php`: 10–15 files, `jpg` / `jpeg` / `png` / `webp`, 5120 KB each.

| Key | Local value | Used for |
|---|---|---|
| `APP_NAME` | `Waybound` | Titles and mail from-name |
| `APP_URL` | `http://tourism-platform.test` | Public disk URLs (`config/filesystems.php`). `.env.example` ships `http://localhost:8000` |
| `DB_CONNECTION` | `sqlite` | `database/database.sqlite`. MySQL keys in `.env.example` are commented out |
| `SESSION_DRIVER` | `database` | `sessions` table |
| `QUEUE_CONNECTION` | `database` | `jobs` table. No worker is required for the current flows |
| `CACHE_STORE` | `database` | `cache` table |
| `FILESYSTEM_DISK` | `local` | Default disk (`storage/app/private`). Experience and admin uploads call the `public` disk directly |
| `MAIL_MAILER` | `log` | No booking mail is sent. `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME` are present and unused by app code |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_DEFAULT_REGION`, `AWS_BUCKET`, `AWS_USE_PATH_STYLE_ENDPOINT` | empty | S3 disk only. Not used by the seed or the experience action |

`php artisan storage:link` points `public/storage` at `storage/app/public`.

Tests use in-memory SQLite (`phpunit.xml`) and do not touch the dev database.

## Seeded logins

Password for every row: `password`.

| Role | Name | Email |
|---|---|---|
| Admin | Nethmi Silva | `nethmi.silva@waybound.test` |
| Driver | Kasun Perera | `kasun.perera@waybound.test` |
| Driver | Ayesha Fernando | `ayesha.fernando@waybound.test` |
| Driver | Ruwan Jayasinghe | `ruwan.jayasinghe@waybound.test` |
| Customer | Mira Chen | `mira.chen@waybound.test` |
| Customer | Jonah Hale | `jonah.hale@waybound.test` |
| Customer | Sofia Berg | `sofia.berg@waybound.test` |

After seeding, Fort & Coast is 20% off ($2,480 → $1,984) and Rock & Village is $50 off ($890 → $840). Ayesha's wallet is $180.00 after a $380 credit and a $200 payout. Amounts are US dollars.

## Checks

```bash
php artisan test --compact
npx tsc --noEmit
```
