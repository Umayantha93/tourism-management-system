<?php

namespace App\Actions;

use App\Enums\TurnStatus;
use App\Models\TourAssignment;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class UpdateTurnStatus
{
    public function __construct(private CreditDriverForTurn $credit) {}

    public function handle(TourAssignment $assignment, TurnStatus $status, ?int $recordedBy = null): TourAssignment
    {
        if ($status === TurnStatus::Completed) {
            return $this->credit->handle($assignment, $recordedBy);
        }

        return DB::transaction(function () use ($assignment, $status) {
            $locked = TourAssignment::query()->lockForUpdate()->findOrFail($assignment->id);

            if ($locked->credited_at !== null) {
                throw ValidationException::withMessages([
                    'status' => 'This turn has already been credited.',
                ]);
            }

            $locked->status = $status;
            $locked->save();

            return $locked;
        });
    }
}
