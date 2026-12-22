<?php

namespace App\Actions;

use App\Data\BookingResult;
use App\Enums\BookingStatus;
use App\Enums\PaymentStatus;
use App\Enums\TourStatus;
use App\Enums\UserRole;
use App\Models\Booking;
use App\Models\Package;
use App\Models\PackageActivity;
use App\Models\PackageStay;
use App\Models\Payment;
use App\Models\Tour;
use App\Models\User;
use App\Support\Money;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class CreateBookingWithRegistration
{
    public function __construct(private CalculatePackagePrice $prices) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(?User $actor, array $data): BookingResult
    {
        if ($actor !== null && ! $actor->isCustomer()) {
            throw ValidationException::withMessages([
                'email' => 'Bookings are placed from a customer account.',
            ]);
        }

        return DB::transaction(function () use ($actor, $data) {
            $registered = false;
            $user = $actor;

            if ($user === null) {
                $user = User::query()->create([
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'phone' => $data['phone'] ?? null,
                    'password' => $data['password'],
                    'role' => UserRole::Customer,
                    'email_verified_at' => now(),
                ]);
                $registered = true;
            }

            $package = Package::query()->lockForUpdate()->findOrFail($data['package_id']);

            if (! $package->is_published) {
                throw ValidationException::withMessages([
                    'package_id' => 'This package is not open for booking.',
                ]);
            }

            $guests = (int) $data['guests'];

            if ($guests > $package->max_guests) {
                throw ValidationException::withMessages([
                    'guests' => 'This package accepts up to '.$package->max_guests.' guests.',
                ]);
            }

            $tour = null;

            if (! empty($data['tour_id'])) {
                $tour = Tour::query()->lockForUpdate()->findOrFail($data['tour_id']);

                if ($tour->package_id !== $package->id) {
                    throw ValidationException::withMessages([
                        'tour_id' => 'Choose a departure for this package.',
                    ]);
                }

                if (! in_array($tour->status, [TourStatus::Scheduled, TourStatus::InProgress], true)) {
                    throw ValidationException::withMessages([
                        'tour_id' => 'That departure is not open.',
                    ]);
                }

                $alreadyBooked = (int) Booking::query()
                    ->where('tour_id', $tour->id)
                    ->whereIn('status', [BookingStatus::Confirmed->value, BookingStatus::Completed->value])
                    ->sum('guests');

                if ($alreadyBooked + $guests > $tour->capacity) {
                    throw ValidationException::withMessages([
                        'guests' => 'That departure does not have enough seats left.',
                    ]);
                }
            }

            $quote = $this->prices->handle($package);
            $original = Money::mul($quote->basePrice, $guests);
            $discount = Money::mul($quote->discountAmount, $guests);
            $total = Money::mul($quote->discountedPrice, $guests);

            $activityIds = collect($data['activity_ids'] ?? [])
                ->map(fn (mixed $id): int => (int) $id)
                ->filter()
                ->unique()
                ->values();

            $activities = $package->activities()->whereIn('id', $activityIds)->get();

            if ($activities->count() !== $activityIds->count()) {
                throw ValidationException::withMessages([
                    'activity_ids' => 'Choose add-ons from this package.',
                ]);
            }

            $perGuest = $activities->reduce(
                fn (string $sum, PackageActivity $activity): string => Money::add($sum, (string) $activity->price),
                '0.00',
            );
            $total = Money::add($total, Money::mul($perGuest, $guests));

            $stay = null;

            if (! empty($data['stay_id'])) {
                $stay = $package->stays()->whereKey($data['stay_id'])->first();

                if (! $stay instanceof PackageStay) {
                    throw ValidationException::withMessages([
                        'stay_id' => 'Choose a stay listed on this package.',
                    ]);
                }
            }

            $booking = Booking::query()->create([
                'reference' => $this->reference(),
                'user_id' => $user->id,
                'package_id' => $package->id,
                'tour_id' => $tour?->id,
                'offer_id' => $quote->offerId,
                'offer_label' => $quote->offerLabel,
                'guests' => $guests,
                'travel_date' => $tour ? $tour->departs_on->toDateString() : $data['travel_date'],
                'original_price' => $original,
                'discount_amount' => $discount,
                'total_price' => $total,
                'status' => BookingStatus::Confirmed,
                'notes' => $data['notes'] ?? null,
                'extras' => $activities->map(fn (PackageActivity $activity): array => [
                    'name' => $activity->name,
                    'price' => (string) $activity->price,
                ])->values()->all(),
                'stay_name' => $stay?->name,
                'stay_discount_percent' => $stay?->discount_percent,
            ]);

            Payment::query()->create([
                'booking_id' => $booking->id,
                'user_id' => $user->id,
                'amount' => $total,
                'method' => $data['payment_method'],
                'status' => PaymentStatus::Paid,
                'reference' => $this->paymentReference(),
                'paid_at' => now(),
            ]);

            return new BookingResult($booking->load(['package', 'payment']), $user, $registered);
        });
    }

    private function reference(): string
    {
        do {
            $reference = 'WB-'.strtoupper(Str::random(6));
        } while (Booking::query()->where('reference', $reference)->exists());

        return $reference;
    }

    private function paymentReference(): string
    {
        do {
            $reference = 'PAY-'.strtoupper(Str::random(8));
        } while (Payment::query()->where('reference', $reference)->exists());

        return $reference;
    }
}
