<?php

namespace App\Http\Requests\Concerns;

trait CastsBooleans
{
    protected function castBoolean(string $key): void
    {
        if (! $this->exists($key)) {
            return;
        }

        $this->merge([
            $key => filter_var($this->input($key), FILTER_VALIDATE_BOOLEAN),
        ]);
    }
}
