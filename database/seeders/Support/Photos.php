<?php

namespace Database\Seeders\Support;

final class Photos
{
    public const GALLE = '/images/destinations/galle-street.jpg';

    public const GALLE_STREET = '/images/destinations/galle-fort.jpg';

    public const KANDY = '/images/destinations/kandy-temple.jpg';

    public const KANDY_LAKE = '/images/destinations/kandy-lake.jpg';

    public const KANDY_VIEW = '/images/destinations/kandy-view.jpg';

    public const ELLA = '/images/destinations/nine-arch.jpg';

    public const ELLA_TRAIN = '/images/destinations/nine-arch-train.jpg';

    public const SIGIRIYA = '/images/destinations/sigiriya.jpg';

    public const SIGIRIYA_AERIAL = 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1600&q=80';

    public const MIRISSA = '/images/destinations/mirissa-aerial.jpg';

    public const MIRISSA_BAY = '/images/destinations/mirissa-bay.jpg';

    public const MIRISSA_COCONUT = '/images/destinations/mirissa-coconut.jpg';

    public const ELEPHANTS = '/images/destinations/elephants.jpg';

    public const TEA_HILLS = '/images/destinations/tea-hills.jpg';

    public const KASUN = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80';

    public const AYESHA = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80';

    public const RUWAN = 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80';

    /**
     * @return array<int, string>
     */
    public static function experiences(): array
    {
        return [
            self::KANDY,
            self::ELLA,
            self::GALLE,
            self::MIRISSA,
            self::SIGIRIYA,
            self::ELEPHANTS,
            self::ELLA_TRAIN,
            self::KANDY_LAKE,
            self::GALLE_STREET,
            self::SIGIRIYA,
            self::MIRISSA_BAY,
            self::TEA_HILLS,
        ];
    }
}
