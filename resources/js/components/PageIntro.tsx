export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
    return (
        <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
            {text ? <p className="text-base leading-7 text-muted-foreground">{text}</p> : null}
        </div>
    );
}
