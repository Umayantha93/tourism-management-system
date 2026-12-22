<?php

namespace App\Data;

use App\Models\Booking;
use App\Models\User;

readonly class BookingResult
{
    public function __construct(
        public Booking $booking,
        public User $user,
        public bool $registered,
    ) {}
}
