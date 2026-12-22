<?php

namespace App\Actions;

use App\Enums\ExperienceStatus;
use App\Models\Booking;
use App\Models\Experience;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

class StoreCustomerExperience
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<int, UploadedFile>  $photos
     */
    public function handle(User $customer, array $data, array $photos): Experience
    {
        $stored = [];

        try {
            return DB::transaction(function () use ($customer, $data, $photos, &$stored) {
                $booking = Booking::query()->lockForUpdate()->findOrFail($data['booking_id']);

                if (! $booking->canBeReviewedBy($customer)) {
                    throw ValidationException::withMessages([
                        'booking_id' => 'This trip is not open for a review.',
                    ]);
                }

                if (count($photos) < 10 || count($photos) > 15) {
                    throw ValidationException::withMessages([
                        'photos' => 'Upload between 10 and 15 photos.',
                    ]);
                }

                $experience = Experience::query()->create([
                    'user_id' => $customer->id,
                    'booking_id' => $booking->id,
                    'package_id' => $booking->package_id,
                    'location_id' => $booking->package()->value('location_id'),
                    'rating' => (int) $data['rating'],
                    'comment' => $data['comment'],
                    'status' => ExperienceStatus::Pending,
                    'rating_applied' => false,
                ]);

                foreach (array_values($photos) as $index => $photo) {
                    $path = $photo->store('experiences/'.$experience->id, 'public');
                    $stored[] = $path;
                    $experience->photos()->create([
                        'path' => $path,
                        'sort_order' => $index,
                    ]);
                }

                return $experience->load('photos');
            });
        } catch (\Throwable $exception) {
            if ($stored !== []) {
                Storage::disk('public')->delete($stored);
            }

            throw $exception;
        }
    }
}
