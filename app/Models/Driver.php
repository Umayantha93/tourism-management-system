<?php

namespace App\Models;

use App\Support\Media;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['user_id', 'photo_path', 'bio', 'license_number', 'balance', 'rating_avg', 'rating_count', 'is_active'])]
class Driver extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'balance' => 'decimal:2',
            'rating_avg' => 'decimal:2',
            'rating_count' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function assignments(): HasMany
    {
        return $this->hasMany(TourAssignment::class);
    }

    public function ledgerEntries(): HasMany
    {
        return $this->hasMany(DriverLedgerEntry::class);
    }

    public function photoUrl(): ?string
    {
        return Media::url($this->photo_path);
    }
}
