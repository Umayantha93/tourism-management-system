<?php

namespace App\Support;

use App\Enums\BookingStatus;
use App\Enums\TourStatus;
use App\Models\Booking;
use App\Models\Driver;
use App\Models\DriverLedgerEntry;
use App\Models\Experience;
use App\Models\Location;
use App\Models\LocationImage;
use App\Models\Message;
use App\Models\MessageThread;
use App\Models\Offer;
use App\Models\Package;
use App\Models\PackageActivity;
use App\Models\PackageImage;
use App\Models\PackageSight;
use App\Models\PackageStay;
use App\Models\Payment;
use App\Models\Tour;
use App\Models\TourAssignment;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

final class Payload
{
    /**
     * @param  LengthAwarePaginator<int, mixed>  $paginator
     * @param  callable(mixed): array<string, mixed>  $map
     * @return array{data: array<int, array<string, mixed>>, current_page: int, last_page: int, prev_page_url: string|null, next_page_url: string|null, total: int}
     */
    public static function page(LengthAwarePaginator $paginator, callable $map): array
    {
        return [
            'data' => collect($paginator->items())->map($map)->values()->all(),
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'prev_page_url' => $paginator->previousPageUrl(),
            'next_page_url' => $paginator->nextPageUrl(),
            'total' => $paginator->total(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function packageCard(Package $package): array
    {
        return [
            'id' => $package->id,
            'name' => $package->name,
            'slug' => $package->slug,
            'summary' => $package->summary,
            'duration_days' => $package->duration_days,
            'cover_url' => $package->coverUrl(),
            'frames' => self::packageFrames($package),
            'location' => [
                'name' => $package->location->name,
                'slug' => $package->location->slug,
            ],
            'pricing' => $package->priceQuote()->toArray(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function packageDetail(Package $package): array
    {
        return [
            ...self::packageCard($package),
            'description' => $package->description,
            'max_guests' => $package->max_guests,
            'inclusions' => $package->inclusions ?? [],
            'images' => $package->images->map(fn ($image) => [
                'id' => $image->id,
                'url' => $image->url(),
            ])->values()->all(),
            'sights' => $package->sights->map(fn (PackageSight $sight): array => [
                'id' => $sight->id,
                'name' => $sight->name,
                'summary' => $sight->summary,
            ])->values()->all(),
            'activities' => $package->activities->map(fn (PackageActivity $activity): array => [
                'id' => $activity->id,
                'name' => $activity->name,
                'summary' => $activity->summary,
                'price' => (string) $activity->price,
            ])->values()->all(),
            'stays' => $package->stays->map(fn (PackageStay $stay): array => [
                'id' => $stay->id,
                'name' => $stay->name,
                'summary' => $stay->summary,
                'discount_percent' => $stay->discount_percent,
            ])->values()->all(),
            'departures' => $package->tours
                ->filter(fn (Tour $tour) => in_array($tour->status, [TourStatus::Scheduled, TourStatus::InProgress], true)
                    && $tour->departs_on->gte(today()))
                ->sortBy('departs_on')
                ->map(fn (Tour $tour) => self::departure($tour))
                ->values()
                ->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function departure(Tour $tour): array
    {
        $booked = $tour->relationLoaded('bookings')
            ? $tour->bookings
                ->filter(fn (Booking $booking) => in_array($booking->status, [BookingStatus::Confirmed, BookingStatus::Completed], true))
                ->sum('guests')
            : (int) $tour->bookings()
                ->whereIn('status', [BookingStatus::Confirmed->value, BookingStatus::Completed->value])
                ->sum('guests');

        return [
            'id' => $tour->id,
            'name' => $tour->name,
            'departs_on' => $tour->departs_on->toDateString(),
            'returns_on' => $tour->returns_on->toDateString(),
            'seats_left' => max(0, $tour->capacity - (int) $booked),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function locationCard(Location $location): array
    {
        return [
            'id' => $location->id,
            'name' => $location->name,
            'slug' => $location->slug,
            'region' => $location->region,
            'country' => $location->country,
            'summary' => $location->summary,
            'cover_url' => $location->coverUrl(),
            'frames' => self::locationFrames($location),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function locationDetail(Location $location): array
    {
        return [
            ...self::locationCard($location),
            'description' => $location->description,
            'images' => $location->images->map(fn ($image) => [
                'id' => $image->id,
                'url' => $image->url(),
                'caption' => $image->caption,
            ])->values()->all(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function driverPublic(Driver $driver): array
    {
        return [
            'id' => $driver->id,
            'name' => $driver->user->name,
            'photo_url' => $driver->photoUrl(),
            'rating_avg' => (string) $driver->rating_avg,
            'rating_count' => $driver->rating_count,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function driverAccount(Driver $driver): array
    {
        return [
            'id' => $driver->id,
            'name' => $driver->user->name,
            'email' => $driver->user->email,
            'phone' => $driver->user->phone,
            'photo_url' => $driver->photoUrl(),
            'bio' => $driver->bio,
            'license_number' => $driver->license_number,
            'balance' => (string) $driver->balance,
            'rating_avg' => (string) $driver->rating_avg,
            'rating_count' => $driver->rating_count,
            'is_active' => $driver->is_active,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function experience(Experience $experience): array
    {
        return [
            'id' => $experience->id,
            'rating' => $experience->rating,
            'comment' => $experience->comment,
            'author' => $experience->user->name,
            'status' => $experience->status->value,
            'photos' => $experience->photos->map(fn ($photo) => [
                'id' => $photo->id,
                'url' => $photo->url(),
            ])->values()->all(),
            'package_name' => $experience->package->name,
            'location_name' => $experience->location->name,
            'created_at' => $experience->created_at?->toIso8601String(),
            'booking_reference' => $experience->booking?->reference,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function ledger(DriverLedgerEntry $entry): array
    {
        return [
            'id' => $entry->id,
            'type' => $entry->type->value,
            'amount' => (string) $entry->amount,
            'balance_after' => (string) $entry->balance_after,
            'description' => $entry->description,
            'created_at' => $entry->created_at?->toIso8601String(),
            'tour' => $entry->assignment?->tour?->name,
            'driver_name' => $entry->driver?->user?->name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function booking(Booking $booking, bool $canReview = false): array
    {
        return [
            'id' => $booking->id,
            'reference' => $booking->reference,
            'guests' => $booking->guests,
            'travel_date' => $booking->travel_date->toDateString(),
            'status' => $booking->status->value,
            'original_price' => (string) $booking->original_price,
            'discount_amount' => (string) $booking->discount_amount,
            'total_price' => (string) $booking->total_price,
            'offer_label' => $booking->offer_label,
            'notes' => $booking->notes,
            'extras' => $booking->extras ?? [],
            'stay_name' => $booking->stay_name,
            'stay_discount_percent' => $booking->stay_discount_percent,
            'can_review' => $canReview,
            'package' => [
                'name' => $booking->package->name,
                'slug' => $booking->package->slug,
                'cover_url' => $booking->package->coverUrl(),
            ],
            'tour' => $booking->tour ? [
                'name' => $booking->tour->name,
                'departs_on' => $booking->tour->departs_on->toDateString(),
            ] : null,
            'payment' => $booking->payment ? [
                'amount' => (string) $booking->payment->amount,
                'method' => $booking->payment->method->value,
                'status' => $booking->payment->status->value,
                'reference' => $booking->payment->reference,
                'paid_at' => $booking->payment->paid_at?->toIso8601String(),
            ] : null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function offer(Offer $offer): array
    {
        return [
            'id' => $offer->id,
            'name' => $offer->name,
            'type' => $offer->type->value,
            'value' => (string) $offer->value,
            'label' => $offer->banner(),
            'starts_at' => $offer->starts_at->toDateString(),
            'ends_at' => $offer->ends_at->toDateString(),
            'is_active' => $offer->is_active,
            'is_current' => $offer->covers(now()),
            'package' => [
                'id' => $offer->package->id,
                'name' => $offer->package->name,
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function tourSummary(Tour $tour): array
    {
        return [
            'id' => $tour->id,
            'name' => $tour->name,
            'departs_on' => $tour->departs_on->toDateString(),
            'returns_on' => $tour->returns_on->toDateString(),
            'capacity' => $tour->capacity,
            'status' => $tour->status->value,
            'package_id' => $tour->package_id,
            'package_name' => $tour->package->name,
            'assignments_count' => $tour->assignments_count ?? $tour->assignments->count(),
            'notes' => $tour->notes,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function assignment(TourAssignment $assignment): array
    {
        return [
            'id' => $assignment->id,
            'label' => $assignment->label,
            'starts_at' => $assignment->starts_at->toIso8601String(),
            'ends_at' => $assignment->ends_at->toIso8601String(),
            'status' => $assignment->status->value,
            'payout_amount' => (string) $assignment->payout_amount,
            'credited_at' => $assignment->credited_at?->toIso8601String(),
            'driver_id' => $assignment->driver_id,
            'driver_name' => $assignment->driver->user->name,
            'tour_name' => $assignment->tour->name,
            'package_name' => $assignment->tour->package->name,
            'notes' => $assignment->notes,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function payment(Payment $payment): array
    {
        return [
            'id' => $payment->id,
            'amount' => (string) $payment->amount,
            'method' => $payment->method->value,
            'status' => $payment->status->value,
            'reference' => $payment->reference,
            'paid_at' => $payment->paid_at?->toIso8601String(),
            'customer_name' => $payment->user->name,
            'booking_reference' => $payment->booking->reference,
            'package_name' => $payment->booking->package->name,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function thread(MessageThread $thread): array
    {
        return [
            'id' => $thread->id,
            'subject' => $thread->subject,
            'customer_name' => $thread->customer->name,
            'last_message_at' => $thread->last_message_at?->toIso8601String(),
            'unread_count' => (int) ($thread->unread_count ?? 0),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function message(Message $message, int $viewerId): array
    {
        return [
            'id' => $message->id,
            'body' => $message->body,
            'sender_name' => $message->sender->name,
            'mine' => $message->sender_id === $viewerId,
            'sent_at' => $message->created_at?->toIso8601String(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function adminLocation(Location $location): array
    {
        return [
            ...self::locationCard($location),
            'description' => $location->description,
            'is_published' => $location->is_published,
            'image_count' => $location->images_count ?? $location->images->count(),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public static function adminPackage(Package $package): array
    {
        return [
            'id' => $package->id,
            'name' => $package->name,
            'slug' => $package->slug,
            'summary' => $package->summary,
            'description' => $package->description,
            'duration_days' => $package->duration_days,
            'base_price' => (string) $package->base_price,
            'max_guests' => $package->max_guests,
            'is_published' => $package->is_published,
            'location_id' => $package->location_id,
            'location_name' => $package->location->name,
            'inclusions' => implode("\n", $package->inclusions ?? []),
            'cover_url' => $package->coverUrl(),
            'pricing' => $package->priceQuote()->toArray(),
            'sights' => $package->sights->map(fn (PackageSight $sight): array => [
                'name' => $sight->name,
                'summary' => $sight->summary,
            ])->values()->all(),
            'activities' => $package->activities->map(fn (PackageActivity $activity): array => [
                'name' => $activity->name,
                'summary' => $activity->summary,
                'price' => (string) $activity->price,
            ])->values()->all(),
            'stays' => $package->stays->map(fn (PackageStay $stay): array => [
                'name' => $stay->name,
                'summary' => $stay->summary,
                'discount_percent' => $stay->discount_percent,
            ])->values()->all(),
        ];
    }

    /**
     * @return array<int, string>
     */
    private static function locationFrames(Location $location): array
    {
        $gallery = $location->relationLoaded('images') ? $location->images : collect();

        return collect([$location->coverUrl()])
            ->merge($gallery->map(fn (LocationImage $image): ?string => $image->url()))
            ->filter()
            ->unique()
            ->values()
            ->all();
    }

    /**
     * @return array<int, string>
     */
    private static function packageFrames(Package $package): array
    {
        $gallery = $package->relationLoaded('images') ? $package->images : collect();

        return collect([$package->coverUrl()])
            ->merge($gallery->map(fn (PackageImage $image): ?string => $image->url()))
            ->filter()
            ->unique()
            ->values()
            ->all();
    }
}
