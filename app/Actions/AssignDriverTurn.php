<?php

namespace App\Actions;

use App\Enums\TurnStatus;
use App\Models\Tour;
use App\Models\TourAssignment;
use App\Support\Money;
use Illuminate\Support\Facades\DB;

class AssignDriverTurn
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(Tour $tour, array $data): TourAssignment
    {
        return DB::transaction(function () use ($tour, $data) {
            $locked = Tour::query()->lockForUpdate()->findOrFail($tour->id);

            return $locked->assignments()->create([
                'driver_id' => $data['driver_id'],
                'label' => $data['label'],
                'starts_at' => $data['starts_at'],
                'ends_at' => $data['ends_at'],
                'status' => TurnStatus::Assigned,
                'payout_amount' => Money::of($data['payout_amount']),
                'notes' => $data['notes'] ?? null,
            ]);
        });
    }
}
