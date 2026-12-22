<?php

namespace App\Actions;

use App\Enums\ExperienceStatus;
use App\Models\Driver;
use App\Models\Experience;
use App\Support\Money;
use Illuminate\Support\Facades\DB;

class ModerateExperience
{
    public function handle(Experience $experience, ExperienceStatus $status): Experience
    {
        return DB::transaction(function () use ($experience, $status) {
            $locked = Experience::query()->lockForUpdate()->findOrFail($experience->id);
            $shouldApply = $status === ExperienceStatus::Approved;

            if ($shouldApply && ! $locked->rating_applied) {
                $this->adjustRatings($locked, 1);
                $locked->rating_applied = true;
            }

            if (! $shouldApply && $locked->rating_applied) {
                $this->adjustRatings($locked, -1);
                $locked->rating_applied = false;
            }

            $locked->status = $status;
            $locked->save();

            return $locked;
        });
    }

    private function adjustRatings(Experience $experience, int $direction): void
    {
        $booking = $experience->booking()->with('tour.assignments')->first();
        $driverIds = $booking?->tour?->assignments?->pluck('driver_id')->unique() ?? collect();

        foreach ($driverIds as $driverId) {
            $driver = Driver::query()->lockForUpdate()->find($driverId);

            if ($driver === null) {
                continue;
            }

            $count = (int) $driver->rating_count;
            $average = Money::of($driver->rating_avg);
            $rating = Money::of($experience->rating);

            if ($direction === 1) {
                $nextCount = $count + 1;
                $driver->rating_count = $nextCount;
                $driver->rating_avg = $count === 0
                    ? $rating
                    : bcdiv(bcadd(bcmul($average, (string) $count, 4), $rating, 4), (string) $nextCount, 2);
            } else {
                $nextCount = max(0, $count - 1);

                if ($nextCount === 0) {
                    $driver->rating_count = 0;
                    $driver->rating_avg = '0.00';
                } else {
                    $driver->rating_count = $nextCount;
                    $driver->rating_avg = bcdiv(
                        bcsub(bcmul($average, (string) $count, 4), $rating, 4),
                        (string) $nextCount,
                        2,
                    );
                }
            }

            $driver->save();
        }
    }
}
