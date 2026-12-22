<?php

namespace App\Actions;

use App\Enums\LedgerType;
use App\Enums\TurnStatus;
use App\Models\Driver;
use App\Models\DriverLedgerEntry;
use App\Models\TourAssignment;
use App\Support\Money;
use Illuminate\Support\Facades\DB;

class CreditDriverForTurn
{
    public function handle(TourAssignment $assignment, ?int $recordedBy = null): TourAssignment
    {
        return DB::transaction(function () use ($assignment, $recordedBy) {
            $locked = TourAssignment::query()->lockForUpdate()->findOrFail($assignment->id);

            if ($locked->credited_at !== null) {
                $locked->status = TurnStatus::Completed;
                $locked->save();

                return $locked;
            }

            $driver = Driver::query()->lockForUpdate()->findOrFail($locked->driver_id);
            $driver->balance = Money::add((string) $driver->balance, (string) $locked->payout_amount);
            $driver->save();

            DriverLedgerEntry::query()->create([
                'driver_id' => $driver->id,
                'tour_assignment_id' => $locked->id,
                'type' => LedgerType::Credit,
                'amount' => $locked->payout_amount,
                'balance_after' => $driver->balance,
                'description' => 'Turn credit · '.$locked->label,
                'recorded_by' => $recordedBy,
            ]);

            $locked->status = TurnStatus::Completed;
            $locked->credited_at = now();
            $locked->save();

            return $locked;
        });
    }
}
