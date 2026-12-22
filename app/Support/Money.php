<?php

namespace App\Support;

final class Money
{
    public static function of(string|int|float $value): string
    {
        return number_format((float) $value, 2, '.', '');
    }

    public static function add(string|int|float $left, string|int|float $right): string
    {
        return bcadd(self::of($left), self::of($right), 2);
    }

    public static function sub(string|int|float $left, string|int|float $right): string
    {
        return bcsub(self::of($left), self::of($right), 2);
    }

    public static function mul(string|int|float $left, string|int|float $right): string
    {
        return bcmul(self::of($left), self::of($right), 2);
    }

    public static function percentage(string|int|float $amount, string|int|float $percent): string
    {
        return bcmul(self::of($amount), bcdiv(self::of($percent), '100', 6), 2);
    }

    public static function min(string|int|float $left, string|int|float $right): string
    {
        return bccomp(self::of($left), self::of($right), 2) <= 0 ? self::of($left) : self::of($right);
    }

    public static function lessThan(string|int|float $left, string|int|float $right): bool
    {
        return bccomp(self::of($left), self::of($right), 2) < 0;
    }
}
