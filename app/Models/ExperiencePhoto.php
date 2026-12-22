<?php

namespace App\Models;

use App\Support\Media;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['experience_id', 'path', 'sort_order'])]
class ExperiencePhoto extends Model
{
    public function experience(): BelongsTo
    {
        return $this->belongsTo(Experience::class);
    }

    public function url(): ?string
    {
        return Media::url($this->path);
    }
}
