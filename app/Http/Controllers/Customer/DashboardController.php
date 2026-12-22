<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $this->authorize('viewAny', Booking::class);

        $bookings = request()->user()->bookings()
            ->with(['package', 'tour', 'payment'])
            ->latest('travel_date')
            ->take(3)
            ->get();

        return Inertia::render('Customer/Dashboard', [
            'bookings' => $bookings->map(fn (Booking $booking) => Payload::booking($booking, $booking->canBeReviewedBy(request()->user())))->values()->all(),
            'open_threads' => request()->user()->messageThreads()->count(),
        ]);
    }
}
