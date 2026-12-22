<?php

namespace App\Http\Requests\Customer;

use App\Models\Booking;
use Illuminate\Foundation\Http\FormRequest;

class StoreExperienceRequest extends FormRequest
{
    public function authorize(): bool
    {
        if (! $this->user()?->isCustomer()) {
            return false;
        }

        if (! $this->filled('booking_id')) {
            return true;
        }

        $booking = Booking::query()->find($this->input('booking_id'));

        return $booking === null || $this->user()->can('review', $booking);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'booking_id' => ['required', 'integer', 'exists:bookings,id'],
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['required', 'string', 'min:20', 'max:2000'],
            'photos' => ['required', 'array', 'min:10', 'max:15'],
            'photos.*' => ['file', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'photos.min' => 'Upload between 10 and 15 photos.',
            'photos.max' => 'Upload between 10 and 15 photos.',
            'photos.*.max' => 'Each photo must be 5 MB or smaller.',
        ];
    }
}
