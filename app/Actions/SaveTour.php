<?php

namespace App\Actions;

use App\Models\Tour;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SaveTour
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data, ?Tour $tour = null): Tour
    {
        return DB::transaction(function () use ($data, $tour) {
            $attributes = [
                'package_id' => $data['package_id'],
                'name' => $data['name'],
                'departs_on' => $data['departs_on'],
                'returns_on' => $data['returns_on'],
                'capacity' => (int) $data['capacity'],
                'status' => $data['status'],
                'notes' => $data['notes'] ?? null,
            ];

            if ($tour === null) {
                return Tour::query()->create($attributes);
            }

            $tour->update($attributes);

            return $tour->refresh();
        });
    }

    public function delete(Tour $tour): void
    {
        if ($tour->bookings()->exists() || $tour->assignments()->whereNotNull('credited_at')->exists()) {
            throw ValidationException::withMessages([
                'tour' => 'This tour has bookings or credited turns and cannot be deleted.',
            ]);
        }

        $tour->delete();
    }
}
