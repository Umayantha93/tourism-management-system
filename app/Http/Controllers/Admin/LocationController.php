<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SaveLocation;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\LocationRequest;
use App\Models\Location;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class LocationController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Location::class);

        $locations = Location::query()->with('images')->orderBy('name')->get();

        return Inertia::render('Admin/Locations/Index', [
            'locations' => $locations->map(fn (Location $location) => Payload::adminLocation($location))->values()->all(),
        ]);
    }

    public function store(LocationRequest $request, SaveLocation $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('cover'), $this->gallery($request));

        return back()->with('success', 'Destination saved.');
    }

    public function update(LocationRequest $request, Location $location, SaveLocation $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('cover'), $this->gallery($request), $location);

        return back()->with('success', 'Destination updated.');
    }

    public function destroy(Location $location, SaveLocation $action): RedirectResponse
    {
        $this->authorize('delete', $location);
        $action->delete($location);

        return back()->with('success', 'Destination removed.');
    }

    /**
     * @return array<int, UploadedFile>
     */
    private function gallery(LocationRequest $request): array
    {
        $files = $request->file('gallery', []);

        return is_array($files) ? array_values(array_filter($files)) : [];
    }
}
