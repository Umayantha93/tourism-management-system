<?php

namespace App\Http\Controllers\Admin;

use App\Enums\ExperienceStatus;
use App\Enums\PaymentStatus;
use App\Enums\TourStatus;
use App\Http\Controllers\Controller;
use App\Models\Driver;
use App\Models\Experience;
use App\Models\Payment;
use App\Models\Tour;
use App\Support\Money;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $this->authorize('viewAny', Payment::class);

        $payments = Payment::query()
            ->with(['user', 'booking.package'])
            ->latest('paid_at')
            ->take(6)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'summary' => [
                'revenue' => Money::of(Payment::query()->where('status', PaymentStatus::Paid)->sum('amount')),
                'outstanding_balances' => Money::of(Driver::query()->sum('balance')),
                'pending_reviews' => Experience::query()->where('status', ExperienceStatus::Pending)->count(),
                'upcoming_tours' => Tour::query()->whereIn('status', [TourStatus::Scheduled, TourStatus::InProgress])->count(),
            ],
            'payments' => $payments->map(fn (Payment $payment) => Payload::payment($payment))->values()->all(),
        ]);
    }
}
