<?php

namespace Database\Seeders;

use App\Actions\CreateBookingWithRegistration;
use App\Actions\CreditDriverForTurn;
use App\Actions\RecordDriverPayout;
use App\Actions\SendMessage;
use App\Enums\BookingStatus;
use App\Enums\ExperienceStatus;
use App\Enums\TourStatus;
use App\Enums\TurnStatus;
use App\Models\Booking;
use App\Models\Driver;
use App\Models\Experience;
use App\Models\Package;
use App\Models\Tour;
use App\Models\TourAssignment;
use App\Models\User;
use Carbon\CarbonInterface;
use Database\Seeders\Support\Photos;
use Illuminate\Database\Seeder;

class OperationsSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->where('email', 'nethmi.silva@waybound.test')->firstOrFail();
        $mira = User::query()->where('email', 'mira.chen@waybound.test')->firstOrFail();
        $jonah = User::query()->where('email', 'jonah.hale@waybound.test')->firstOrFail();
        $sofia = User::query()->where('email', 'sofia.berg@waybound.test')->firstOrFail();

        $kasun = Driver::query()->whereRelation('user', 'email', 'kasun.perera@waybound.test')->firstOrFail();
        $ayesha = Driver::query()->whereRelation('user', 'email', 'ayesha.fernando@waybound.test')->firstOrFail();
        $ruwan = Driver::query()->whereRelation('user', 'email', 'ruwan.jayasinghe@waybound.test')->firstOrFail();

        $fort = Package::query()->where('slug', 'fort-and-coast')->firstOrFail();
        $temple = Package::query()->where('slug', 'temple-mornings')->firstOrFail();
        $hills = Package::query()->where('slug', 'hill-country-line')->firstOrFail();
        $rock = Package::query()->where('slug', 'rock-and-village')->firstOrFail();

        $galleTour = $this->tour($fort, 'Galle departure', now()->addDays(21), 7, 8, TourStatus::Scheduled, 'Meet at Bandaranaike arrivals.');
        $this->turn($galleTour, $kasun, 'Coast road', '420.00', TurnStatus::Assigned);

        $kandyTour = $this->tour($temple, 'March temple circuit', now()->subDays(40), 6, 6, TourStatus::Scheduled, 'Completed without weather delays.');
        $kandyTurn = $this->turn($kandyTour, $ayesha, 'Temple circuit', '380.00', TurnStatus::Assigned);

        $ellaTour = $this->tour($hills, 'Gap road circuit', now()->subDays(18), 8, 10, TourStatus::Scheduled, null);
        $ellaTurn = $this->turn($ellaTour, $ruwan, 'Hill transfer', '510.00', TurnStatus::Assigned);

        $sigiriyaTour = $this->tour($rock, 'Village week', now()->subDay(), 5, 8, TourStatus::Scheduled, null);

        $bookings = app(CreateBookingWithRegistration::class);
        $bookings->handle($mira, $this->booking($fort, $galleTour, 2, 'card'));
        $sofiaBooking = $bookings->handle($sofia, $this->booking($temple, $kandyTour, 1, 'bank'))->booking;
        $bathing = $rock->activities()->where('name', 'Elephant bathing')->firstOrFail();
        $lodge = $rock->stays()->where('name', 'Habarana Lodge')->firstOrFail();
        $bookings->handle($jonah, [
            ...$this->booking($rock, $sigiriyaTour, 2, 'card'),
            'activity_ids' => [$bathing->id],
            'stay_id' => $lodge->id,
        ]);
        $miraPast = $bookings->handle($mira, $this->booking($hills, $ellaTour, 1, 'card'))->booking;

        $sofiaBooking->update(['status' => BookingStatus::Completed]);
        $miraPast->update(['status' => BookingStatus::Completed]);
        $kandyTour->update(['status' => TourStatus::Completed]);
        $ellaTour->update(['status' => TourStatus::Completed]);
        $sigiriyaTour->update(['status' => TourStatus::Completed]);

        $credit = app(CreditDriverForTurn::class);
        $credit->handle($kandyTurn, $admin->id);
        $credit->handle($ellaTurn, $admin->id);

        app(RecordDriverPayout::class)->handle($ayesha, '200.00', $admin, 'December settlement');

        $this->experience($sofia, $sofiaBooking, 5, ExperienceStatus::Approved, true, 'Kandy before the coaches: lake mist, a bakery that knew our name by day three, and Ayesha timing every transfer so the temple mornings stayed ours.', array_slice(Photos::experiences(), 0, 10));
        $this->experience($mira, $miraPast, 4, ExperienceStatus::Pending, false, 'The Ella gap was the day I will keep. Cloud low enough to make conversation short, and a lodge dinner that made up for the climb. Sharing this while the photos are still on my camera roll.', array_slice(Photos::experiences(), 2, 10));

        $thread = app(SendMessage::class);
        $message = $thread->handle($mira, null, 'If the coast road closes after rain, do we still walk the Galle ramparts that week?', 'Ramparts after rain');
        $thread->handle($admin, $message->thread, 'Yes. We switch the Unawatuna hop to the boat and keep the same guide. I will confirm the jetty the evening before.');
    }

    private function tour(Package $package, string $name, CarbonInterface $departs, int $days, int $capacity, TourStatus $status, ?string $notes): Tour
    {
        return $package->tours()->create([
            'name' => $name,
            'departs_on' => $departs->toDateString(),
            'returns_on' => $departs->copy()->addDays($days - 1)->toDateString(),
            'capacity' => $capacity,
            'status' => $status,
            'notes' => $notes,
        ]);
    }

    private function turn(Tour $tour, Driver $driver, string $label, string $payout, TurnStatus $status): TourAssignment
    {
        return $tour->assignments()->create([
            'driver_id' => $driver->id,
            'label' => $label,
            'starts_at' => $tour->departs_on->copy()->setTime(8, 30),
            'ends_at' => $tour->returns_on->copy()->setTime(18, 0),
            'status' => $status,
            'payout_amount' => $payout,
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function booking(Package $package, Tour $tour, int $guests, string $method): array
    {
        return [
            'package_id' => $package->id,
            'tour_id' => $tour->id,
            'guests' => $guests,
            'travel_date' => $tour->departs_on->toDateString(),
            'payment_method' => $method,
            'notes' => null,
        ];
    }

    /**
     * @param  array<int, string>  $photos
     */
    private function experience(User $user, Booking $booking, int $rating, ExperienceStatus $status, bool $applied, string $comment, array $photos): void
    {
        $booking->load('package');

        $experience = Experience::query()->create([
            'user_id' => $user->id,
            'booking_id' => $booking->id,
            'package_id' => $booking->package_id,
            'location_id' => $booking->package->location_id,
            'rating' => $rating,
            'comment' => $comment,
            'status' => $status,
            'rating_applied' => $applied,
        ]);

        foreach ($photos as $index => $path) {
            $experience->photos()->create([
                'path' => $path,
                'sort_order' => $index,
            ]);
        }
    }
}
