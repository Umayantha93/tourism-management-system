<?php

namespace App\Http\Controllers\Web;

use App\Enums\ExperienceStatus;
use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Location;
use App\Models\Package;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function index(): Response
    {
        $locations = Location::query()->published()->with('images')->orderBy('name')->get();

        return Inertia::render('Locations/Index', [
            'locations' => $locations->map(fn (Location $location) => Payload::locationCard($location))->values()->all(),
        ]);
    }

    public function show(Location $location): Response
    {
        abort_unless($location->is_published, 404);

        $location->load('images');

        $packages = Package::query()
            ->published()
            ->where('location_id', $location->id)
            ->with(['location', 'offers', 'images'])
            ->get();

        $experiences = Experience::query()
            ->where('location_id', $location->id)
            ->where('status', ExperienceStatus::Approved)
            ->with(['user', 'photos', 'package', 'location', 'booking'])
            ->latest()
            ->get();

        return Inertia::render('Locations/Show', [
            'location' => Payload::locationDetail($location),
            'packages' => $packages->map(fn (Package $package) => Payload::packageCard($package))->values()->all(),
            'experiences' => $experiences->map(fn (Experience $experience) => Payload::experience($experience))->values()->all(),
        ]);
    }
}
