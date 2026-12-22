<?php

namespace App\Policies;

use App\Models\Driver;
use App\Models\User;
use App\Policies\Concerns\ManagesAsAdmin;

class DriverPolicy
{
    use ManagesAsAdmin;

    public function viewWallet(User $user, Driver $driver): bool
    {
        return $user->isAdmin() || $user->id === $driver->user_id;
    }
}
