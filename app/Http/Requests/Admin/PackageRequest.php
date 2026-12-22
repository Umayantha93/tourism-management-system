<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Concerns\CastsBooleans;
use App\Models\Package;
use Illuminate\Foundation\Http\FormRequest;

class PackageRequest extends FormRequest
{
    use CastsBooleans;

    public function authorize(): bool
    {
        $package = $this->route('package');

        return $package instanceof Package
            ? ($this->user()?->can('update', $package) ?? false)
            : ($this->user()?->can('create', Package::class) ?? false);
    }

    protected function prepareForValidation(): void
    {
        $this->castBoolean('is_published');

        $this->merge([
            'sights' => $this->filledRows('sights'),
            'activities' => $this->filledRows('activities'),
            'stays' => $this->filledRows('stays'),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'location_id' => ['required', 'integer', 'exists:locations,id'],
            'name' => ['required', 'string', 'max:160'],
            'summary' => ['required', 'string', 'max:280'],
            'description' => ['required', 'string', 'max:5000'],
            'duration_days' => ['required', 'integer', 'min:1', 'max:60'],
            'base_price' => ['required', 'numeric', 'min:1', 'max:100000'],
            'max_guests' => ['required', 'integer', 'min:1', 'max:30'],
            'inclusions' => ['nullable', 'string', 'max:2000'],
            'is_published' => ['required', 'boolean'],
            'cover' => ['nullable', 'image', 'max:5120'],
            'gallery' => ['nullable', 'array', 'max:8'],
            'gallery.*' => ['image', 'max:5120'],
            'sights' => ['nullable', 'array', 'max:12'],
            'sights.*.name' => ['required', 'string', 'max:160'],
            'sights.*.summary' => ['required', 'string', 'max:240'],
            'activities' => ['nullable', 'array', 'max:12'],
            'activities.*.name' => ['required', 'string', 'max:160'],
            'activities.*.summary' => ['required', 'string', 'max:240'],
            'activities.*.price' => ['required', 'numeric', 'min:1', 'max:2000'],
            'stays' => ['nullable', 'array', 'max:8'],
            'stays.*.name' => ['required', 'string', 'max:160'],
            'stays.*.summary' => ['required', 'string', 'max:240'],
            'stays.*.discount_percent' => ['required', 'integer', 'min:1', 'max:40'],
        ];
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function filledRows(string $key): array
    {
        $rows = $this->input($key, []);

        if (! is_array($rows)) {
            return [];
        }

        return collect($rows)
            ->filter(fn (mixed $row): bool => is_array($row) && filled(trim((string) ($row['name'] ?? ''))))
            ->map(function (array $row): array {
                $row['name'] = trim((string) ($row['name'] ?? ''));
                $row['summary'] = trim((string) ($row['summary'] ?? ''));

                return $row;
            })
            ->values()
            ->all();
    }
}
