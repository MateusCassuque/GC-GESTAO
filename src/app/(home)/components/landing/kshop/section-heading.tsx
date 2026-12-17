import { cn } from '@/lib/utils'

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = 'center',
    className,
}: {
    eyebrow?: string
    title: React.ReactNode
    description?: React.ReactNode
    align?: 'center' | 'left'
    className?: string
}) {
    return (
        <div
            className={cn(
                'max-w-2xl',
                align === 'center' ? 'mx-auto text-center' : 'text-left',
                className
            )}
        >
            {eyebrow ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-300">
                    <span className="size-1 rounded-full bg-orange-400" />
                    {eyebrow}
                </span>
            ) : null}

            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-[-0.025em] text-foreground sm:text-4xl">
                {title}
            </h2>

            {description ? (
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {description}
                </p>
            ) : null}
        </div>
    )
}
