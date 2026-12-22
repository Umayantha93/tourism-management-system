<?php

namespace App\Actions;

use App\Enums\LedgerType;
use App\Models\Driver;
use App\Models\DriverLedgerEntry;
use App\Models\User;
use App\Support\Money;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RecordDriverPayout
{
    public function handle(Driver $driver, string $amount, User $admin, ?string $note = null): DriverLedgerEntry
    {
        $amount = Money::of($amount);

        if (Money::lessThan($amount, '0.01')) {
            throw ValidationException::withMessages([
                'amount' => 'Enter a payout greater than zero.',
            ]);
        }

        return DB::transaction(function () use ($driver, $amount, $admin, $note) {
            $locked = Driver::query()->lockForUpdate()->findOrFail($driver->id);

            if (Money::lessThan((string) $locked->balance, $amount)) {
                throw ValidationException::withMessages([
                    'amount' => 'Payout exceeds the driver balance.',
                ]);
            }

            $locked->balance = Money::sub((string) $locked->balance, $amount);
            $locked->save();

            return DriverLedgerEntry::query()->create([
                'driver_id' => $locked->id,
                'type' => LedgerType::Payout,
                'amount' => $amount,
                'balance_after' => $locked->balance,
                'description' => $note !== null && $note !== '' ? $note : 'Payout settled',
                'recorded_by' => $admin->id,
            ]);
        });
    }
}
