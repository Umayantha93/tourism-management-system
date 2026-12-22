<?php

namespace App\Actions;

use App\Models\Offer;
use App\Support\Money;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class SaveOffer
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data, ?Offer $offer = null): Offer
    {
        return DB::transaction(function () use ($data, $offer) {
            $attributes = [
                'package_id' => $data['package_id'],
                'name' => $data['name'],
                'type' => $data['type'],
                'value' => Money::of($data['value']),
                'starts_at' => Carbon::parse($data['starts_at'])->startOfDay(),
                'ends_at' => Carbon::parse($data['ends_at'])->endOfDay(),
                'is_active' => (bool) $data['is_active'],
            ];

            if ($offer === null) {
                return Offer::query()->create($attributes);
            }

            $offer->update($attributes);

            return $offer->refresh();
        });
    }

    public function delete(Offer $offer): void
    {
        $offer->delete();
    }
}
