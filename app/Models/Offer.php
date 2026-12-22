<?php

namespace App\Models;

use App\Enums\OfferType;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['package_id', 'name', 'type', 'value', 'starts_at', 'ends_at', 'is_active'])]
class Offer extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'type' => OfferType::class,
            'value' => 'decimal:2',
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'is_active' => 'boolean',
        ];
    }

    public function package(): BelongsTo
    {
        return $this->belongsTo(Package::class);
    }

    public function covers(CarbonInterface $on): bool
    {
        return $this->is_active
            && $this->starts_at->lte($on)
            && $this->ends_at->gte($on);
    }

    public function banner(): string
    {
        return $this->type->banner((string) $this->value);
    }

    /**
     * @param  Builder<Offer>  $query
     * @return Builder<Offer>
     */
    public function scopeActiveOn(Builder $query, CarbonInterface $on): Builder
    {
        return $query
            ->where('is_active', true)
            ->where('starts_at', '<=', $on)
            ->where('ends_at', '>=', $on);
    }
}
