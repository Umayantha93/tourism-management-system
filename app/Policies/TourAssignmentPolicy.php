<?php

namespace App\Policies;

use App\Models\TourAssignment;
use App\Models\User;

class TourAssignmentPolicy
{
    public function view(User $user, TourAssignment $assignment): bool
    {
        return $user->isAdmin() || $user->id === $assignment->driver->user_id;
    }

    public function update(User $user, mixed $model = null): bool
    {
        return $user->isAdmin();
    }
}
