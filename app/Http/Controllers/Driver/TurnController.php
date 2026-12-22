<?php

namespace App\Http\Controllers\Driver;

use App\Http\Controllers\Controller;
use App\Models\TourAssignment;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class TurnController extends Controller
{
    public function __invoke(): Response
    {
        $driver = request()->user()->driver()->firstOrFail();
        $this->authorize('viewWallet', $driver);

        $assignments = $driver->assignments()
            ->with(['driver.user', 'tour.package'])
            ->orderByDesc('starts_at')
            ->get();

        return Inertia::render('Driver/Turns', [
            'turns' => $assignments->map(fn (TourAssignment $assignment) => Payload::assignment($assignment))->values()->all(),
        ]);
    }
}
