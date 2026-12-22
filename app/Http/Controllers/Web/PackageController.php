<?php

namespace App\Http\Controllers\Web;

use App\Enums\ExperienceStatus;
use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Package;
use App\Support\Payload;
use Inertia\Inertia;
use Inertia\Response;

class PackageController extends Controller
{
    public function index(): Response
    {
        $packages = Package::query()
            ->published()
            ->with(['location', 'offers', 'images'])
            ->orderBy('name')
            ->get()
            ->sortByDesc(fn (Package $package) => $package->has_active_offer)
            ->values();

        return Inertia::render('Packages/Index', [
            'packages' => $packages->map(fn (Package $package) => Payload::packageCard($package))->values()->all(),
        ]);
    }

    public function show(Package $package): Response
    {
        abort_unless($package->is_published, 404);

        $package->load(['location', 'offers', 'images', 'sights', 'activities', 'stays', 'tours.bookings']);

        $experiences = Experience::query()
            ->where('package_id', $package->id)
            ->where('status', ExperienceStatus::Approved)
            ->with(['user', 'photos', 'package', 'location', 'booking'])
            ->latest()
            ->get();

        return Inertia::render('Packages/Show', [
            'package' => Payload::packageDetail($package),
            'experiences' => $experiences->map(fn (Experience $experience) => Payload::experience($experience))->values()->all(),
        ]);
    }
}
