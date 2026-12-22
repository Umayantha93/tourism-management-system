<?php

namespace App\Http\Requests\Admin;

use App\Enums\OfferType;
use App\Http\Requests\Concerns\CastsBooleans;
use App\Models\Offer;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class OfferRequest extends FormRequest
{
    use CastsBooleans;

    public function authorize(): bool
    {
        $offer = $this->route('offer');

        return $offer instanceof Offer
            ? ($this->user()?->can('update', $offer) ?? false)
            : ($this->user()?->can('create', Offer::class) ?? false);
    }

    protected function prepareForValidation(): void
    {
        $this->castBoolean('is_active');
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'package_id' => ['required', 'integer', 'exists:packages,id'],
            'name' => ['required', 'string', 'max:120'],
            'type' => ['required', Rule::enum(OfferType::class)],
            'value' => ['required', 'numeric', 'min:0.01', Rule::when($this->input('type') === OfferType::Percentage->value, 'max:100')],
            'starts_at' => ['required', 'date'],
            'ends_at' => ['required', 'date', 'after_or_equal:starts_at'],
            'is_active' => ['required', 'boolean'],
        ];
    }
}
