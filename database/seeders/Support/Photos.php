<?php

namespace Database\Seeders\Support;

final class Photos
{
    public const GALLE = 'https://upload.wikimedia.org/wikipedia/commons/7/78/Galle_Fort_wall_and_lighthouse.jpg';

    public const GALLE_STREET = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/SL_Galle_Fort_asv2020-01_img24.jpg/1280px-SL_Galle_Fort_asv2020-01_img24.jpg';

    public const KANDY = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/SL_Kandy_asv2020-01_img34_Sacred_Tooth_Temple.jpg/1280px-SL_Kandy_asv2020-01_img34_Sacred_Tooth_Temple.jpg';

    public const ELLA = 'https://upload.wikimedia.org/wikipedia/commons/2/20/Nine_Arch_Bridge.jpg';

    public const SIGIRIYA = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Sigiriya.jpg/1280px-Sigiriya.jpg';

    public const SIGIRIYA_AERIAL = 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1600&q=80';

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
            self::GALLE_STREET,
            self::SIGIRIYA,
            self::SIGIRIYA_AERIAL,
            self::ELLA,
            self::KANDY,
            self::GALLE,
            self::SIGIRIYA,
            self::GALLE_STREET,
            self::SIGIRIYA_AERIAL,
        ];
    }
}
