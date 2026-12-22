<?php

namespace App\Models;

use App\Enums\TurnStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['tour_id', 'driver_id', 'label', 'starts_at', 'ends_at', 'status', 'payout_amount', 'credited_at', 'notes'])]
class TourAssignment extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'status' => TurnStatus::class,
            'payout_amount' => 'decimal:2',
            'credited_at' => 'datetime',
        ];
    }

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    public function driver(): BelongsTo
    {
        return $this->belongsTo(Driver::class);
    }

    public function ledgerEntries(): HasMany
    {
        return $this->hasMany(DriverLedgerEntry::class);
    }
}
