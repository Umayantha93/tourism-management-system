<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $people = [
            ['Nethmi Silva', 'nethmi.silva@waybound.test', UserRole::Admin, '+94 11 555 0148'],
            ['Mira Chen', 'mira.chen@waybound.test', UserRole::Customer, '+1 628 555 0194'],
            ['Jonah Hale', 'jonah.hale@waybound.test', UserRole::Customer, '+44 7700 900218'],
            ['Sofia Berg', 'sofia.berg@waybound.test', UserRole::Customer, '+46 70 555 21 09'],
        ];

        foreach ($people as [$name, $email, $role, $phone]) {
            User::query()->create([
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'password' => 'password',
                'role' => $role,
                'email_verified_at' => now(),
            ]);
        }
    }
}
