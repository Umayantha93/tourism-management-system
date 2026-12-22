<?php

namespace App\Http\Requests\Admin;

use App\Http\Requests\Concerns\CastsBooleans;
use App\Models\Driver;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DriverRequest extends FormRequest
{
    use CastsBooleans;

    public function authorize(): bool
    {
        $driver = $this->route('driver');

        return $driver instanceof Driver
            ? ($this->user()?->can('update', $driver) ?? false)
            : ($this->user()?->can('create', Driver::class) ?? false);
    }

    protected function prepareForValidation(): void
    {
        $this->castBoolean('is_active');
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $driver = $this->route('driver');
        $userId = $driver instanceof Driver ? $driver->user_id : null;

        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($userId)],
            'phone' => ['nullable', 'string', 'max:40'],
            'password' => [$driver ? 'nullable' : 'required', 'string', 'min:8'],
            'bio' => ['nullable', 'string', 'max:2000'],
            'license_number' => ['nullable', 'string', 'max:80'],
            'is_active' => ['required', 'boolean'],
            'photo' => ['nullable', 'image', 'max:5120'],
        ];
    }
}
