<?php

namespace App\Http\Requests\Admin;

use App\Enums\ExperienceStatus;
use App\Models\Experience;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ModerateExperienceRequest extends FormRequest
{
    public function authorize(): bool
    {
        $experience = $this->route('experience');

        return $experience instanceof Experience
            && ($this->user()?->can('moderate', $experience) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::in([ExperienceStatus::Approved->value, ExperienceStatus::Hidden->value])],
        ];
    }
}
