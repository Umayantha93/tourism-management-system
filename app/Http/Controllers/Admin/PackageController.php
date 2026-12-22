<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SavePackage;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\PackageRequest;
use App\Models\Location;
use App\Models\Package;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class PackageController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Package::class);

        $packages = Package::query()->with(['location', 'offers', 'sights', 'activities', 'stays'])->orderBy('name')->get();

        return Inertia::render('Admin/Packages/Index', [
            'packages' => $packages->map(fn (Package $package) => Payload::adminPackage($package))->values()->all(),
            'locations' => Location::query()->orderBy('name')->get(['id', 'name'])->map(fn (Location $location) => [
                'id' => $location->id,
                'name' => $location->name,
            ])->values()->all(),
        ]);
    }

    public function store(PackageRequest $request, SavePackage $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('cover'), $this->gallery($request));

        return back()->with('success', 'Package saved.');
    }

    public function update(PackageRequest $request, Package $package, SavePackage $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('cover'), $this->gallery($request), $package);

        return back()->with('success', 'Package updated.');
    }

    public function destroy(Package $package, SavePackage $action): RedirectResponse
    {
        $this->authorize('delete', $package);
        $action->delete($package);

        return back()->with('success', 'Package removed.');
    }

    /**
     * @return array<int, UploadedFile>
     */
    private function gallery(PackageRequest $request): array
    {
        $files = $request->file('gallery', []);

        return is_array($files) ? array_values(array_filter($files)) : [];
    }
}
