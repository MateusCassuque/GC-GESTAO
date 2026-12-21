'use client'

import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SectionCardProps {
    title?: string
    description?: string
    icon?: LucideIcon
    actions?: React.ReactNode
    children: React.ReactNode
    className?: string
    bodyClassName?: string
    /** Remove o padding interno (para tabelas que já tratam do seu espaço) */
    flush?: boolean
}

/**
 * Cartão de secção com cabeçalho — usado por tabelas, gráficos e painéis.
 * Garante raio, borda, sombra e espaçamento idênticos em todo o painel.
 */
export function SectionCard({
    title,
    description,
    icon: Icon,
    actions,
    children,
    className,
    bodyClassName,
    flush = false,
}: SectionCardProps) {
    return (
        <section
            className={cn(
                'surface overflow-hidden rounded-2xl transition-[box-shadow,border-color] duration-300',
                className
            )}
        >
            {(title || actions) && (
                <header className="relative flex flex-col gap-3 border-b bg-gradient-to-b from-muted/40 to-transparent px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
                    <div className="flex min-w-0 items-center gap-3">
                        {Icon ? (
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/10">
                                <Icon className="size-4" />
                            </span>
                        ) : null}

                        <div className="min-w-0">
                            {title ? (
                                <h3 className="text-[15px] leading-tight font-semibold tracking-tight break-words">
                                    {title}
                                </h3>
                            ) : null}
                            {description ? (
                                <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                                    {description}
                                </p>
                            ) : null}
                        </div>
                    </div>

                    {actions ? (
                        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2 sm:shrink-0 sm:justify-end">
                            {actions}
                        </div>
                    ) : null}
                </header>
            )}

            <div className={cn(flush ? '' : 'p-4 sm:p-5', bodyClassName)}>
                {children}
            </div>
        </section>
    )
}
