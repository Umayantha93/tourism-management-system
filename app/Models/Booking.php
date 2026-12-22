<?php

namespace App\Models;

use App\Enums\BookingStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

#[Fillable(['reference', 'user_id', 'package_id', 'tour_id', 'offer_id', 'offer_label', 'guests', 'travel_date', 'original_price', 'discount_amount', 'total_price', 'status', 'notes', 'extras', 'stay_name', 'stay_discount_percent'])]
class Booking extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'guests' => 'integer',
            'travel_date' => 'date',
            'original_price' => 'decimal:2',
            'discount_amount' => 'decimal:2',
            'total_price' => 'decimal:2',
            'status' => BookingStatus::class,
            'extras' => 'array',
            'stay_discount_percent' => 'integer',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function package(): BelongsTo
    {
        return $this->belongsTo(Package::class);
    }

    public function tour(): BelongsTo
    {
        return $this->belongsTo(Tour::class);
    }

    public function offer(): BelongsTo
    {
        return $this->belongsTo(Offer::class);
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }

    public function experience(): HasOne
    {
        return $this->hasOne(Experience::class);
    }

    public function canBeReviewedBy(User $user): bool
    {
        return $user->isCustomer()
            && $user->id === $this->user_id
            && in_array($this->status, [BookingStatus::Confirmed, BookingStatus::Completed], true)
            && $this->travel_date->lte(today())
            && ! $this->alreadyReviewed();
    }

    private function alreadyReviewed(): bool
    {
        if ($this->relationLoaded('experience')) {
            return $this->experience !== null;
        }

        return $this->experience()->exists();
    }
}
