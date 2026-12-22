<?php

namespace App\Http\Controllers\Driver;

use App\Http\Controllers\Controller;
use App\Models\DriverLedgerEntry;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class LedgerController extends Controller
{
    public function __invoke(): Response
    {
        $driver = request()->user()->driver()->firstOrFail();
        $this->authorize('viewWallet', $driver);

        $entries = $driver->ledgerEntries()->with(['assignment.tour', 'driver.user'])->latest()->paginate(12);

        return Inertia::render('Driver/Ledger', [
            'balance' => (string) $driver->balance,
            'entries' => Payload::page($entries, fn (DriverLedgerEntry $entry) => Payload::ledger($entry)),
        ]);
    }
}
