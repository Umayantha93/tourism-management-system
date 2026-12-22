<?php

namespace App\Http\Controllers\Admin;

use App\Actions\AssignDriverTurn;
use App\Actions\SaveTour;
use App\Actions\UpdateTurnStatus;
use App\Enums\TurnStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AssignTurnRequest;
use App\Http\Requests\Admin\TourRequest;
use App\Http\Requests\Admin\UpdateTurnRequest;
use App\Models\Driver;
use App\Models\Package;
use App\Models\Tour;
use App\Models\TourAssignment;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TourController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Tour::class);

        $tours = Tour::query()->with('package')->withCount('assignments')->orderBy('departs_on')->get();

        return Inertia::render('Admin/Tours/Index', [
            'tours' => $tours->map(fn (Tour $tour) => Payload::tourSummary($tour))->values()->all(),
            'packages' => Package::query()->orderBy('name')->get(['id', 'name'])->map(fn (Package $package) => [
                'id' => $package->id,
                'name' => $package->name,
            ])->values()->all(),
        ]);
    }

    public function store(TourRequest $request, SaveTour $action): RedirectResponse
    {
        $tour = $action->handle($request->validated());

        return redirect()->route('admin.tours.show', $tour)->with('success', 'Tour created.');
    }

    public function show(Tour $tour): Response
    {
        $this->authorize('view', $tour);

        $tour->load(['package', 'assignments.driver.user']);

        return Inertia::render('Admin/Tours/Show', [
            'tour' => Payload::tourSummary($tour),
            'assignments' => $tour->assignments->map(fn (TourAssignment $assignment) => Payload::assignment($assignment))->values()->all(),
            'drivers' => Driver::query()->where('is_active', true)->with('user:id,name')->orderBy('id')->get()->map(fn (Driver $driver) => [
                'id' => $driver->id,
                'name' => $driver->user->name,
            ])->values()->all(),
            'packages' => Package::query()->orderBy('name')->get(['id', 'name'])->map(fn (Package $package) => [
                'id' => $package->id,
                'name' => $package->name,
            ])->values()->all(),
        ]);
    }

    public function update(TourRequest $request, Tour $tour, SaveTour $action): RedirectResponse
    {
        $action->handle($request->validated(), $tour);

        return back()->with('success', 'Tour updated.');
    }

    public function destroy(Tour $tour, SaveTour $action): RedirectResponse
    {
        $this->authorize('delete', $tour);
        $action->delete($tour);

        return redirect()->route('admin.tours.index')->with('success', 'Tour removed.');
    }

    public function assign(AssignTurnRequest $request, Tour $tour, AssignDriverTurn $action): RedirectResponse
    {
        $action->handle($tour, $request->validated());

        return back()->with('success', 'Driver assigned to this turn.');
    }

    public function updateTurn(UpdateTurnRequest $request, TourAssignment $assignment, UpdateTurnStatus $action): RedirectResponse
    {
        $action->handle($assignment, TurnStatus::from($request->validated('status')), $request->user()->id);

        return back()->with('success', 'Turn updated.');
    }
}
