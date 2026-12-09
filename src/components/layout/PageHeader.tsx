'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
    icon?: LucideIcon
    /** Pequena etiqueta acima do título (ex.: secção ou contexto) */
    eyebrow?: string
    title: React.ReactNode
    description?: React.ReactNode
    /** Elemento exibido ao lado do título (ex.: badge de plano) */
    badge?: React.ReactNode
    actions?: React.ReactNode
    className?: string
}

/**
 * Cabeçalho padrão de todas as páginas do painel.
 * Ícone em bloco tintado + título + descrição à esquerda, acções à direita.
 */
export function PageHeader({ icon: Icon, eyebrow, title, description, badge, actions, className }: PageHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
                'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between',
                className
            )}
        >
            <div className="flex min-w-0 items-start gap-3.5">
                {Icon ? (
                    <span
                        className={cn(
                            'relative flex size-12 shrink-0 items-center justify-center rounded-2xl',
                            'bg-gradient-to-br from-primary/16 via-primary/8 to-transparent text-primary',
                            'ring-1 ring-primary/15',
                            'shadow-[inset_0_1px_0_rgb(255_255_255/0.55)] dark:shadow-none'
                        )}
                    >
                        <Icon className="size-5" strokeWidth={2.1} />
                    </span>
                ) : null}

                <div className="min-w-0">
                    {eyebrow ? (
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground/80">
                            {eyebrow}
                        </p>
                    ) : null}

                    <div className="flex flex-wrap items-center gap-2.5">
                        <h1 className="text-[1.6rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">
                            {title}
                        </h1>
                        {badge}
                    </div>

                    {description ? (
                        <div className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                            {description}
                        </div>
                    ) : null}
                </div>
            </div>

            {actions ? (
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {actions}
                </div>
            ) : null}
        </motion.div>
    )
}
