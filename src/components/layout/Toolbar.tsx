'use client'

import { cn } from '@/lib/utils'

interface ToolbarProps {
    children: React.ReactNode
    className?: string
}

/**
 * Barra de filtros/pesquisa uniforme: cartão único com os controlos alinhados.
 */
export function Toolbar({ children, className }: ToolbarProps) {
    return (
        <div
            className={cn(
                'surface flex flex-col gap-3 rounded-2xl p-3 backdrop-blur-sm lg:flex-row lg:items-center',
                className
            )}
        >
            {children}
        </div>
    )
}

interface ToolbarGroupProps {
    children: React.ReactNode
    className?: string
}

/** Agrupa controlos relacionados dentro da barra (pesquisa, selects, acções). */
export function ToolbarGroup({ children, className }: ToolbarGroupProps) {
    return (
        <div className={cn('flex flex-wrap items-center gap-2', className)}>
            {children}
        </div>
    )
}
