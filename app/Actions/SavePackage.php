<?php

namespace App\Actions;

use App\Models\Package;
use App\Support\Money;
use App\Support\Slugs;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SavePackage
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile>  $gallery
     */
    public function handle(array $data, ?UploadedFile $cover, array $gallery, ?Package $package = null): Package
    {
        return DB::transaction(function () use ($data, $cover, $gallery, $package) {
            $attributes = [
                'location_id' => $data['location_id'],
                'name' => $data['name'],
                'slug' => Slugs::unique(Package::class, $data['name'], $package?->id),
                'summary' => $data['summary'],
                'description' => $data['description'],
                'duration_days' => (int) $data['duration_days'],
                'base_price' => Money::of($data['base_price']),
                'inclusions' => $this->inclusions($data['inclusions'] ?? ''),
                'max_guests' => (int) $data['max_guests'],
                'is_published' => (bool) $data['is_published'],
            ];

            if ($cover !== null) {
                $attributes['cover_image'] = $cover->store('packages', 'public');
            }

            if ($package === null) {
                $package = Package::query()->create($attributes);
            } else {
                $package->update($attributes);
            }

            $nextOrder = (int) $package->images()->max('sort_order') + 1;

            foreach (array_values($gallery) as $offset => $image) {
                $package->images()->create([
                    'path' => $image->store('packages/'.$package->id, 'public'),
                    'sort_order' => $nextOrder + $offset,
                ]);
            }

            $this->replace($package->sights(), $data['sights'] ?? [], fn (array $row, int $index): array => [
                'name' => $row['name'],
                'summary' => $row['summary'],
                'sort_order' => $index + 1,
            ]);

            $this->replace($package->activities(), $data['activities'] ?? [], fn (array $row, int $index): array => [
                'name' => $row['name'],
                'summary' => $row['summary'],
                'price' => Money::of($row['price']),
                'sort_order' => $index + 1,
            ]);

            $this->replace($package->stays(), $data['stays'] ?? [], fn (array $row, int $index): array => [
                'name' => $row['name'],
                'summary' => $row['summary'],
                'discount_percent' => (int) $row['discount_percent'],
                'sort_order' => $index + 1,
            ]);

            return $package->load(['location', 'images', 'offers', 'sights', 'activities', 'stays']);
        });
    }

    public function delete(Package $package): void
    {
        if ($package->bookings()->exists() || $package->tours()->exists()) {
            throw ValidationException::withMessages([
                'package' => 'This package has tours or bookings and cannot be deleted.',
            ]);
        }

        $package->delete();
    }

    /**
     * @param  HasMany<covariant \Illuminate\Database\Eloquent\Model, Package>  $relation
     * @param  array<int, array<string, mixed>>  $rows
     * @param  callable(array<string, mixed>, int): array<string, mixed>  $map
     */
    private function replace(HasMany $relation, array $rows, callable $map): void
    {
        $relation->delete();

        foreach (array_values($rows) as $index => $row) {
            $relation->create($map($row, $index));
        }
    }

    /**
     * @return array<int, string>
     */
    private function inclusions(string $raw): array
    {
        $lines = preg_split('/\r\n|\r|\n/', $raw) ?: [];

        return collect($lines)
            ->map(fn (string $line) => trim($line))
            ->filter()
            ->values()
            ->all();
    }
}
