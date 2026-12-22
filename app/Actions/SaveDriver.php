<?php

namespace App\Actions;

use App\Enums\UserRole;
use App\Models\Driver;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SaveDriver
{
    /**
     * @param  array<string, mixed>  $data
     */
    public function handle(array $data, ?UploadedFile $photo, ?Driver $driver = null): Driver
    {
        return DB::transaction(function () use ($data, $photo, $driver) {
            if ($driver === null) {
                $user = User::query()->create([
                    'name' => $data['name'],
                    'email' => $data['email'],
                    'phone' => $data['phone'] ?? null,
                    'password' => $data['password'],
                    'role' => UserRole::Driver,
                    'email_verified_at' => now(),
                ]);

                return $user->driver()->create([
                    'bio' => $data['bio'] ?? null,
                    'license_number' => $data['license_number'] ?? null,
                    'is_active' => (bool) $data['is_active'],
                    'photo_path' => $photo?->store('drivers', 'public'),
                    'balance' => '0.00',
                    'rating_avg' => '0.00',
                    'rating_count' => 0,
                ]);
            }

            $user = $driver->user()->lockForUpdate()->firstOrFail();
            $user->fill([
                'name' => $data['name'],
                'email' => $data['email'],
                'phone' => $data['phone'] ?? null,
            ]);

            if (! empty($data['password'])) {
                $user->password = $data['password'];
            }

            $user->save();

            $driver->fill([
                'bio' => $data['bio'] ?? null,
                'license_number' => $data['license_number'] ?? null,
                'is_active' => (bool) $data['is_active'],
            ]);

            if ($photo !== null) {
                $driver->photo_path = $photo->store('drivers', 'public');
            }

            $driver->save();

            return $driver->load('user');
        });
    }

    public function delete(Driver $driver): void
    {
        DB::transaction(function () use ($driver) {
            $locked = Driver::query()->lockForUpdate()->findOrFail($driver->id);

            if ($locked->ledgerEntries()->exists() || $locked->assignments()->exists()) {
                throw ValidationException::withMessages([
                    'driver' => 'This driver has tour or ledger history. Mark them inactive instead of deleting.',
                ]);
            }

            $user = $locked->user;
            $locked->delete();
            $user?->delete();
        });
    }
}
