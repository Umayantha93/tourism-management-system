<?php

namespace App\Http\Controllers\Web;

use App\Enums\ExperienceStatus;
use App\Http\Controllers\Controller;
use App\Models\Driver;
use App\Models\Experience;
use App\Models\Location;
use App\Models\Package;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $locations = Location::query()->published()->with('images')->latest()->take(4)->get();

        $packages = Package::query()
            ->published()
            ->with(['location', 'offers', 'images'])
            ->get()
            ->sortByDesc(fn (Package $package) => $package->has_active_offer)
            ->take(4)
            ->values();

        $experiences = Experience::query()
            ->where('status', ExperienceStatus::Approved)
            ->with(['user', 'photos', 'package', 'location', 'booking'])
            ->latest()
            ->take(2)
            ->get();

        $drivers = Driver::query()
            ->where('is_active', true)
            ->with('user:id,name')
            ->orderByDesc('rating_avg')
            ->take(3)
            ->get();

        return Inertia::render('Home', [
            'locations' => $locations->map(fn (Location $location) => Payload::locationCard($location))->values()->all(),
            'packages' => $packages->map(fn (Package $package) => Payload::packageCard($package))->values()->all(),
            'experiences' => $experiences->map(fn (Experience $experience) => Payload::experience($experience))->values()->all(),
            'drivers' => $drivers->map(fn (Driver $driver) => Payload::driverPublic($driver))->values()->all(),
        ]);
    }
}
