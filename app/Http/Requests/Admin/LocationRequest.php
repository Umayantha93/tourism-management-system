<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Concerns\CastsBooleans;
use App\Models\Location;
use Illuminate\Foundation\Http\FormRequest;

class LocationRequest extends FormRequest
{
    use CastsBooleans;

    public function authorize(): bool
    {
        $location = $this->route('location');

        return $location instanceof Location
            ? ($this->user()?->can('update', $location) ?? false)
            : ($this->user()?->can('create', Location::class) ?? false);
    }

    protected function prepareForValidation(): void
    {
        $this->castBoolean('is_published');
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'region' => ['required', 'string', 'max:120'],
            'country' => ['required', 'string', 'max:120'],
            'summary' => ['required', 'string', 'max:280'],
            'description' => ['required', 'string', 'max:5000'],
            'is_published' => ['required', 'boolean'],
            'cover' => ['nullable', 'image', 'max:5120'],
            'gallery' => ['nullable', 'array', 'max:8'],
            'gallery.*' => ['image', 'max:5120'],
        ];
    }
}
