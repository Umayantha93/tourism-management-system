<?php

namespace App\Http\Controllers\Web;

use App\Actions\CreateBookingWithRegistration;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookingRequest;
use App\Models\Package;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function create(Package $package): Response
    {
        abort_unless($package->is_published, 404);

        $package->load(['location', 'offers', 'images', 'sights', 'activities', 'stays', 'tours.bookings']);
        $user = request()->user();

        return Inertia::render('Checkout/Show', [
            'package' => Payload::packageDetail($package),
            'guest' => $user === null,
            'blocked' => $user !== null && ! $user->isCustomer(),
            'account' => $user?->isCustomer() ? [
                'name' => $user->name,
                'email' => $user->email,
            ] : null,
        ]);
    }

    public function store(StoreBookingRequest $request, CreateBookingWithRegistration $action): RedirectResponse
    {
        $result = $action->handle($request->user(), $request->validated());

        if ($result->registered) {
            Auth::login($result->user);
            $request->session()->regenerate();
        }

        return redirect()
            ->route('customer.bookings')
            ->with('success', 'You are booked. '.$result->booking->reference.' is confirmed.');
    }
}
