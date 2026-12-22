<?php

namespace App\Http\Controllers\Admin;

use App\Actions\RecordDriverPayout;
use App\Enums\LedgerType;
use App\Enums\PaymentStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePayoutRequest;
use App\Models\Driver;
use App\Models\DriverLedgerEntry;
use App\Models\Payment;
use App\Support\Money;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class LedgerController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Payment::class);

        $payments = Payment::query()->with(['user', 'booking.package'])->latest('paid_at')->paginate(10);
        $payouts = DriverLedgerEntry::query()
            ->where('type', LedgerType::Payout)
            ->with(['driver.user', 'assignment.tour'])
            ->latest()
            ->take(12)
            ->get();

        return Inertia::render('Admin/Ledger/Index', [
            'summary' => [
                'revenue' => Money::of(Payment::query()->where('status', PaymentStatus::Paid)->sum('amount')),
                'outstanding_balances' => Money::of(Driver::query()->sum('balance')),
                'payouts' => Money::of(DriverLedgerEntry::query()->where('type', LedgerType::Payout)->sum('amount')),
            ],
            'payments' => Payload::page($payments, fn (Payment $payment) => Payload::payment($payment)),
            'payouts' => $payouts->map(fn (DriverLedgerEntry $entry) => Payload::ledger($entry))->values()->all(),
            'drivers' => Driver::query()->with('user:id,name')->orderBy('id')->get()->map(fn (Driver $driver) => [
                'id' => $driver->id,
                'name' => $driver->user->name,
                'balance' => (string) $driver->balance,
            ])->values()->all(),
        ]);
    }

    public function store(StorePayoutRequest $request, RecordDriverPayout $action): RedirectResponse
    {
        $driver = Driver::query()->findOrFail($request->validated('driver_id'));
        $action->handle($driver, (string) $request->validated('amount'), $request->user(), $request->validated('note'));

        return back()->with('success', 'Payout settled and the driver ledger updated.');
    }
}
