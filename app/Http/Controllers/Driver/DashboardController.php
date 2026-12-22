<?php

namespace App\Http\Controllers\Driver;

use App\Enums\TurnStatus;
use App\Http\Controllers\Controller;
use App\Models\Driver;
use App\Models\DriverLedgerEntry;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $driver = $this->driver();
        $this->authorize('viewWallet', $driver);

        $entries = $driver->ledgerEntries()->with(['assignment.tour', 'driver.user'])->latest()->take(6)->get();

        return Inertia::render('Driver/Dashboard', [
            'wallet' => [
                'balance' => (string) $driver->balance,
                'completed_turns' => $driver->assignments()->where('status', TurnStatus::Completed)->count(),
                'upcoming_turns' => $driver->assignments()->whereIn('status', [TurnStatus::Assigned, TurnStatus::InProgress])->count(),
            ],
            'entries' => $entries->map(fn (DriverLedgerEntry $entry) => Payload::ledger($entry))->values()->all(),
        ]);
    }

    private function driver(): Driver
    {
        return request()->user()->driver()->firstOrFail();
    }
}
