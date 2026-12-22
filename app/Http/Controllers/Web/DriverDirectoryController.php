<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Driver;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class DriverDirectoryController extends Controller
{
    public function __invoke(): Response
    {
        $drivers = Driver::query()
            ->where('is_active', true)
            ->with('user:id,name')
            ->orderByDesc('rating_avg')
            ->get();

        return Inertia::render('Drivers/Index', [
            'drivers' => $drivers->map(fn (Driver $driver) => Payload::driverPublic($driver))->values()->all(),
        ]);
    }
}
