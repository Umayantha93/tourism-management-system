<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SaveDriver;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\DriverRequest;
use App\Models\Driver;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class DriverController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Driver::class);

        $drivers = Driver::query()->with('user')->orderByDesc('is_active')->orderBy('id')->get();

        return Inertia::render('Admin/Drivers/Index', [
            'drivers' => $drivers->map(fn (Driver $driver) => Payload::driverAccount($driver))->values()->all(),
        ]);
    }

    public function store(DriverRequest $request, SaveDriver $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('photo'));

        return back()->with('success', 'Driver added.');
    }

    public function update(DriverRequest $request, Driver $driver, SaveDriver $action): RedirectResponse
    {
        $action->handle($request->validated(), $request->file('photo'), $driver);

        return back()->with('success', 'Driver updated.');
    }

    public function destroy(Driver $driver, SaveDriver $action): RedirectResponse
    {
        $this->authorize('delete', $driver);
        $action->delete($driver);

        return back()->with('success', 'Driver removed.');
    }
}
