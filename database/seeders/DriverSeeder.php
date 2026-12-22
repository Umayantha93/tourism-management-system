<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Database\Seeders\Support\Photos;
use Illuminate\Database\Seeder;

class DriverSeeder extends Seeder
{
    public function run(): void
    {
        $drivers = [
            ['Kasun Perera', 'kasun.perera@waybound.test', '+94 77 555 0190', Photos::KASUN, 'Galle ramparts, the south-coast road, and the boat timing that keeps a bay afternoon intact.', 'WP-B-4412', '4.90', 28],
            ['Ayesha Fernando', 'ayesha.fernando@waybound.test', '+94 71 555 0144', Photos::AYESHA, 'Kandy temple hours, the lake loop, and quiet transfers into the tea hills.', 'CP-B-2281', '4.80', 19],
            ['Ruwan Jayasinghe', 'ruwan.jayasinghe@waybound.test', '+94 76 555 0188', Photos::RUWAN, 'Ella gap weather, the hill-country road, and the long transfer days when the train is full.', 'UP-B-7730', '4.70', 14],
        ];

        foreach ($drivers as [$name, $email, $phone, $photo, $bio, $license, $rating, $count]) {
            $user = User::query()->create([
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'password' => 'password',
                'role' => UserRole::Driver,
                'email_verified_at' => now(),
            ]);

            $user->driver()->create([
                'photo_path' => $photo,
                'bio' => $bio,
                'license_number' => $license,
                'balance' => '0.00',
                'rating_avg' => $rating,
                'rating_count' => $count,
                'is_active' => true,
            ]);
        }
    }
}
