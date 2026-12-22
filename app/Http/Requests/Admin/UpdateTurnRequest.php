<?php

namespace App\Http\Requests\Admin;

use App\Enums\TurnStatus;
use App\Models\TourAssignment;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTurnRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update', TourAssignment::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'status' => ['required', Rule::enum(TurnStatus::class)],
        ];
    }
}
