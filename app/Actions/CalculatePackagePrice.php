<?php

namespace App\Actions;

use App\Data\PackagePrice;
use App\Enums\OfferType;
use App\Models\Offer;
use App\Models\Package;
use App\Support\Money;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;

class CalculatePackagePrice
{
    public function handle(Package $package, ?CarbonInterface $on = null): PackagePrice
    {
        $on ??= Carbon::now();
        $original = Money::of($package->base_price);
        $offer = $this->bestOffer($package, $on, $original);

        if ($offer === null) {
            return new PackagePrice($original, '0.00', $original, null, null, false);
        }

        $discount = $this->discountFor($original, $offer);
        $final = Money::sub($original, $discount);

        return new PackagePrice(
            $original,
            $discount,
            $final,
            $offer->id,
            $offer->banner(),
            true,
        );
    }

    private function bestOffer(Package $package, CarbonInterface $on, string $original): ?Offer
    {
        $offers = $package->relationLoaded('offers')
            ? $package->offers->filter(fn (Offer $offer) => $offer->covers($on))
            : $package->offers()->activeOn($on)->get();

        $best = null;
        $bestDiscount = '0.00';

        foreach ($offers as $offer) {
            $discount = $this->discountFor($original, $offer);

            if (bccomp($discount, $bestDiscount, 2) === 1) {
                $best = $offer;
                $bestDiscount = $discount;
            }
        }

        return $best;
    }

    private function discountFor(string $original, Offer $offer): string
    {
        $raw = $offer->type === OfferType::Percentage
            ? Money::percentage($original, (string) $offer->value)
            : Money::of($offer->value);

        return Money::min($original, $raw);
    }
}
