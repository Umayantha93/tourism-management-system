<?php

namespace App\Data;

readonly class PackagePrice
{
    public function __construct(
        public string $basePrice,
        public string $discountAmount,
        public string $discountedPrice,
        public ?int $offerId,
        public ?string $offerLabel,
        public bool $hasActiveOffer,
    ) {}

    /**
     * @return array{base_price: string, discount_amount: string, discounted_price: string, offer_id: int|null, offer_label: string|null, has_active_offer: bool}
     */
    public function toArray(): array
    {
        return [
            'base_price' => $this->basePrice,
            'discount_amount' => $this->discountAmount,
            'discounted_price' => $this->discountedPrice,
            'offer_id' => $this->offerId,
            'offer_label' => $this->offerLabel,
            'has_active_offer' => $this->hasActiveOffer,
        ];
    }
}
