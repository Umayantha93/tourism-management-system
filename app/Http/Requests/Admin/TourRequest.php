<?php

namespace App\Http\Requests\Admin;

use App\Enums\TourStatus;
use App\Models\Tour;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TourRequest extends FormRequest
{
    public function authorize(): bool
    {
        $tour = $this->route('tour');

        return $tour instanceof Tour
            ? ($this->user()?->can('update', $tour) ?? false)
            : ($this->user()?->can('create', Tour::class) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'package_id' => ['required', 'integer', 'exists:packages,id'],
            'name' => ['required', 'string', 'max:160'],
            'departs_on' => ['required', 'date'],
            'returns_on' => ['required', 'date', 'after_or_equal:departs_on'],
            'capacity' => ['required', 'integer', 'min:1', 'max:100'],
            'status' => ['required', Rule::enum(TourStatus::class)],
            'notes' => ['nullable', 'string', 'max:2000'],
        ];
    }
}
