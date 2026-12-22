<?php

namespace App\Http\Controllers\Admin;

use App\Actions\SaveOffer;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\OfferRequest;
use App\Models\Offer;
use App\Models\Package;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class OfferController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Offer::class);

        $offers = Offer::query()->with('package')->latest('starts_at')->get();

        return Inertia::render('Admin/Offers/Index', [
            'offers' => $offers->map(fn (Offer $offer) => Payload::offer($offer))->values()->all(),
            'packages' => Package::query()->orderBy('name')->get(['id', 'name'])->map(fn (Package $package) => [
                'id' => $package->id,
                'name' => $package->name,
            ])->values()->all(),
        ]);
    }

    public function store(OfferRequest $request, SaveOffer $action): RedirectResponse
    {
        $action->handle($request->validated());

        return back()->with('success', 'Offer saved.');
    }

    public function update(OfferRequest $request, Offer $offer, SaveOffer $action): RedirectResponse
    {
        $action->handle($request->validated(), $offer);

        return back()->with('success', 'Offer updated.');
    }

    public function destroy(Offer $offer, SaveOffer $action): RedirectResponse
    {
        $this->authorize('delete', $offer);
        $action->delete($offer);

        return back()->with('success', 'Offer removed.');
    }
}
