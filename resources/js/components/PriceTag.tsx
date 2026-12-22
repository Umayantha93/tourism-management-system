import { money } from '@/lib/format';
import type { PackagePrice } from '@/types';

export function PriceTag({ pricing }: { pricing: PackagePrice }) {
    if (!pricing.has_active_offer) {
        return <p className="text-lg font-semibold">{money(pricing.base_price)}</p>;
    }

    return (
        <p className="flex flex-wrap items-baseline gap-2">
            <span className="text-lg font-semibold">{money(pricing.discounted_price)}</span>
            <span className="text-sm text-muted-foreground line-through">{money(pricing.base_price)}</span>
        </p>
    );
}
