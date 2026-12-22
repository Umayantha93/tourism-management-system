<?php

namespace App\Http\Requests;

use App\Enums\PaymentMethod;
use App\Enums\UserRole;
use App\Models\Package;
use App\Models\Tour;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();

        return $user === null || $user->role === UserRole::Customer;
    }

    protected function prepareForValidation(): void
    {
        if ($this->input('stay_id') === '' || $this->input('stay_id') === null) {
            $this->merge(['stay_id' => null]);
        }

        $ids = $this->input('activity_ids', []);

        $this->merge([
            'activity_ids' => is_array($ids) ? array_values($ids) : [],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $guest = $this->user() === null;

        return [
            'package_id' => ['required', 'integer', 'exists:packages,id'],
            'tour_id' => ['nullable', 'integer', 'exists:tours,id'],
            'guests' => ['required', 'integer', 'min:1', 'max:12'],
            'travel_date' => ['required', 'date', 'after_or_equal:today'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
            'notes' => ['nullable', 'string', 'max:1000'],
            'activity_ids' => ['nullable', 'array', 'max:12'],
            'activity_ids.*' => ['integer', 'distinct'],
            'stay_id' => ['nullable', 'integer'],
            'name' => [Rule::requiredIf($guest), 'nullable', 'string', 'max:120'],
            'email' => [Rule::requiredIf($guest), 'nullable', 'email', 'max:255', Rule::unique('users', 'email')],
            'password' => [Rule::requiredIf($guest), 'nullable', 'string', 'min:8', 'confirmed'],
            'phone' => ['nullable', 'string', 'max:40'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $package = Package::query()->find($this->input('package_id'));

            if ($package && (int) $this->input('guests') > $package->max_guests) {
                $validator->errors()->add('guests', 'This package accepts up to '.$package->max_guests.' guests.');
            }

            if ($this->filled('tour_id') && $package) {
                $tour = Tour::query()->find($this->input('tour_id'));

                if ($tour === null || $tour->package_id !== $package->id) {
                    $validator->errors()->add('tour_id', 'Choose a departure for this package.');
                }
            }

            if ($package instanceof Package) {
                $activityIds = collect($this->input('activity_ids', []))
                    ->map(fn (mixed $id): int => (int) $id)
                    ->filter()
                    ->unique()
                    ->values();

                if ($activityIds->isNotEmpty() && $package->activities()->whereIn('id', $activityIds)->count() !== $activityIds->count()) {
                    $validator->errors()->add('activity_ids', 'Choose add-ons from this package.');
                }

                if ($this->filled('stay_id') && ! $package->stays()->whereKey($this->input('stay_id'))->exists()) {
                    $validator->errors()->add('stay_id', 'Choose a stay listed on this package.');
                }
            }
        });
    }
}
