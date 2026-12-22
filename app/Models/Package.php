<?php

namespace App\Models;

use App\Actions\CalculatePackagePrice;
use App\Data\PackagePrice;
use App\Support\Media;
use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['location_id', 'name', 'slug', 'summary', 'description', 'duration_days', 'base_price', 'cover_image', 'inclusions', 'max_guests', 'is_published'])]
class Package extends Model
{
    private ?PackagePrice $resolvedPrice = null;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'base_price' => 'decimal:2',
            'inclusions' => 'array',
            'duration_days' => 'integer',
            'max_guests' => 'integer',
            'is_published' => 'boolean',
        ];
    }

    public function location(): BelongsTo
    {
        return $this->belongsTo(Location::class);
    }

    public function images(): HasMany
    {
        return $this->hasMany(PackageImage::class)->orderBy('sort_order');
    }

    public function sights(): HasMany
    {
        return $this->hasMany(PackageSight::class)->orderBy('sort_order');
    }

    public function activities(): HasMany
    {
        return $this->hasMany(PackageActivity::class)->orderBy('sort_order');
    }

    public function stays(): HasMany
    {
        return $this->hasMany(PackageStay::class)->orderBy('sort_order');
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    public function tours(): HasMany
    {
        return $this->hasMany(Tour::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function experiences(): HasMany
    {
        return $this->hasMany(Experience::class);
    }

    public function coverUrl(): ?string
    {
        return Media::url($this->cover_image);
    }

    public function priceQuote(?CarbonInterface $on = null): PackagePrice
    {
        if ($on !== null) {
            return app(CalculatePackagePrice::class)->handle($this, $on);
        }

        return $this->resolvedPrice ??= app(CalculatePackagePrice::class)->handle($this);
    }

    protected function discountAmount(): Attribute
    {
        return Attribute::get(fn (): string => $this->priceQuote()->discountAmount);
    }

    protected function discountedPrice(): Attribute
    {
        return Attribute::get(fn (): string => $this->priceQuote()->discountedPrice);
    }

    protected function offerLabel(): Attribute
    {
        return Attribute::get(fn (): ?string => $this->priceQuote()->offerLabel);
    }

    protected function hasActiveOffer(): Attribute
    {
        return Attribute::get(fn (): bool => $this->priceQuote()->hasActiveOffer);
    }

    /**
     * @param  Builder<Package>  $query
     * @return Builder<Package>
     */
    public function scopePublished($query)
    {
        return $query->where('is_published', true);
    }
}
