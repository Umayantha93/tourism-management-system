<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class BookingController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Booking::class);

        $bookings = request()->user()->bookings()
            ->with(['package', 'tour', 'payment'])
            ->latest()
            ->get();

        return Inertia::render('Customer/Bookings', [
            'bookings' => $bookings->map(fn (Booking $booking) => Payload::booking($booking, $booking->canBeReviewedBy(request()->user())))->values()->all(),
        ]);
    }
}
