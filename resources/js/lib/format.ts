export function money(value: string | number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(Number(value));
}

export function moneyExact(value: string | number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(Number(value));
}

export function dateLabel(value: string | null | undefined): string {
    if (!value) {
        return '—';
    }

    const normalized = value.length === 10 ? `${value}T00:00:00` : value;

    return new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(normalized));
}

export function ratingLabel(value: string | number): string {
    return Number(value).toFixed(1);
}

export function titleCase(value: string): string {
    return value.replaceAll('_', ' ');
}
