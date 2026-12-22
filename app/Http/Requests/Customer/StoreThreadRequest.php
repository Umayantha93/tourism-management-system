<?php

namespace App\Http\Requests\Customer;

use App\Models\MessageThread;
use Illuminate\Foundation\Http\FormRequest;

class StoreThreadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create', MessageThread::class) ?? false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'subject' => ['required', 'string', 'max:140'],
            'body' => ['required', 'string', 'max:5000'],
        ];
    }
}
