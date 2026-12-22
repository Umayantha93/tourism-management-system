<?php

namespace App\Actions;

use App\Models\Location;
use App\Support\Slugs;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SaveLocation
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile>  $gallery
     */
    public function handle(array $data, ?UploadedFile $cover, array $gallery, ?Location $location = null): Location
    {
        return DB::transaction(function () use ($data, $cover, $gallery, $location) {
            $attributes = [
                'name' => $data['name'],
                'slug' => Slugs::unique(Location::class, $data['name'], $location?->id),
                'region' => $data['region'],
                'country' => $data['country'],
                'summary' => $data['summary'],
                'description' => $data['description'],
                'is_published' => (bool) $data['is_published'],
            ];

            if ($cover !== null) {
                $attributes['cover_image'] = $cover->store('locations', 'public');
            }

            if ($location === null) {
                $location = Location::query()->create($attributes);
            } else {
                $location->update($attributes);
            }

            $nextOrder = (int) $location->images()->max('sort_order') + 1;

            foreach (array_values($gallery) as $offset => $image) {
                $location->images()->create([
                    'path' => $image->store('locations/'.$location->id, 'public'),
                    'sort_order' => $nextOrder + $offset,
                ]);
            }

            return $location->load('images');
        });
    }

    public function delete(Location $location): void
    {
        if ($location->packages()->exists()) {
            throw ValidationException::withMessages([
                'location' => 'Remove this destination’s packages before deleting it.',
            ]);
        }

        $location->delete();
    }
}
