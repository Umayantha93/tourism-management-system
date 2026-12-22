<?php

namespace App\Http\Controllers\Admin;

use App\Actions\ModerateExperience;
use App\Enums\ExperienceStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ModerateExperienceRequest;
use App\Models\Experience;
use App\Support\Payload;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ReviewController extends Controller
{
    public function index(): Response
    {
        $this->authorize('viewAny', Experience::class);

        $experiences = Experience::query()
            ->with(['user', 'photos', 'package', 'location', 'booking'])
            ->latest()
            ->paginate(8);

        return Inertia::render('Admin/Reviews/Index', [
            'experiences' => Payload::page($experiences, fn (Experience $experience) => Payload::experience($experience)),
        ]);
    }

    public function update(ModerateExperienceRequest $request, Experience $experience, ModerateExperience $action): RedirectResponse
    {
        $action->handle($experience, ExperienceStatus::from($request->validated('status')));

        return back()->with('success', 'Review updated.');
    }
}
