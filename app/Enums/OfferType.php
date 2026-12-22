<?php

namespace App\Enums;

enum OfferType: string
{
    case Percentage = 'percentage';
    case Fixed = 'fixed';

    public function banner(string $value): string
    {
        $number = rtrim(rtrim(number_format((float) $value, 2, '.', ''), '0'), '.');

        return $this === self::Percentage
            ? $number.'% OFF'
            : '-$'.$number.' OFF';
    }
}
