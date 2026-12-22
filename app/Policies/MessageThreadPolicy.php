<?php

namespace App\Policies;

use App\Models\MessageThread;
use App\Models\User;

class MessageThreadPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin() || $user->isCustomer();
    }

    public function view(User $user, MessageThread $thread): bool
    {
        return $user->isAdmin() || $user->id === $thread->customer_id;
    }

    public function create(User $user): bool
    {
        return $user->isCustomer();
    }

    public function reply(User $user, MessageThread $thread): bool
    {
        return $this->view($user, $thread);
    }
}
