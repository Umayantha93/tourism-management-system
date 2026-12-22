<?php

namespace App\Enums;

enum ExperienceStatus: string
{
    case Pending = 'pending';
    case Approved = 'approved';
    case Hidden = 'hidden';
}
