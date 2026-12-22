<?php

namespace App\Http\Controllers\Customer;

use App\Actions\StoreCustomerExperience;
use App\Http\Controllers\Controller;
use App\Http\Requests\Customer\StoreExperienceRequest;
use App\Models\Booking;
use App\Models\Experience;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Experience::class);

        $experiences = request()->user()->experiences()
            ->with(['user', 'photos', 'package', 'location', 'booking'])
            ->latest()
            ->get();

        return Inertia::render('Customer/Experiences/Index', [
            'experiences' => $experiences->map(fn (Experience $experience) => Payload::experience($experience))->values()->all(),
        ]);
    }

    public function create(): Response
    {
        $this->authorize('viewAny', Booking::class);

        $bookings = request()->user()->bookings()->with('package')->latest('travel_date')->get()
            ->filter(fn (Booking $booking) => $booking->canBeReviewedBy(request()->user()))
            ->map(fn (Booking $booking) => [
                'id' => $booking->id,
                'reference' => $booking->reference,
                'package_name' => $booking->package->name,
                'travel_date' => $booking->travel_date->toDateString(),
            ])->values()->all();

        return Inertia::render('Customer/Experiences/Create', [
            'bookings' => $bookings,
        ]);
    }

    public function store(StoreExperienceRequest $request, StoreCustomerExperience $action): RedirectResponse
    {
        $photos = $request->file('photos', []);
        $photos = is_array($photos) ? array_values(array_filter($photos)) : [];

        /** @var array<int, UploadedFile> $photos */
        $action->handle($request->user(), $request->safe()->except('photos'), $photos);

        return redirect()->route('customer.experiences.index')->with('success', 'Experience sent for review.');
    }
}
