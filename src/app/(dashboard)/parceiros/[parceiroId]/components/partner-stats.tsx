'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AnimatedCount } from '../../components/team/team-stats'

type Accent = 'sky' | 'emerald' | 'amber' | 'violet' | 'rose'

const ACCENTS: Record<
    Accent,
    { icon: string; bar: string; glow: string }
> = {
    sky: {
        icon: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        bar: 'bg-sky-500',
        glow: 'bg-sky-500/12',
    },
    emerald: {
        icon: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        glow: 'bg-emerald-500/12',
    },
    amber: {
        icon: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        bar: 'bg-amber-500',
        glow: 'bg-amber-500/12',
    },
    violet: {
        icon: 'bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        bar: 'bg-violet-500',
        glow: 'bg-violet-500/12',
    },
    rose: {
        icon: 'bg-rose-500/12 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        bar: 'bg-rose-500',
        glow: 'bg-rose-500/12',
    },
}

interface PartnerStatProps {
    label: string
    value: number
    icon: LucideIcon
    accent?: Accent
    hint?: ReactNode
    progress?: number
    progressLabel?: string
    delay?: number
    format?: (value: number) => string
    className?: string
}

/** Cartão de indicador da página de um membro, com contador animado. */
export function PartnerStat({
    label,
    value,
    icon: Icon,
    accent = 'sky',
    hint,
    progress,
    progressLabel,
    delay = 0,
    format,
    className,
}: PartnerStatProps) {
    const a = ACCENTS[accent]
    const safeValue = Number.isFinite(value) ? value : 0
    const safeProgress =
        progress === undefined
            ? undefined
            : Math.min(100, Math.max(0, progress))

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className={cn(
                'surface surface-hover group relative overflow-hidden rounded-2xl p-5',
                className
            )}
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100',
                    a.glow
                )}
            />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {label}
                    </p>
                    <p className="mt-1.5 text-2xl font-semibold leading-none tracking-tight tabular-nums">
                        <AnimatedCount value={safeValue} format={format} />
                    </p>
                </div>

                <span
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                        a.icon
                    )}
                >
                    <Icon className="size-[18px]" />
                </span>
            </div>

            {safeProgress !== undefined ? (
                <div className="relative mt-3.5 space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                            className={cn('h-full rounded-full', a.bar)}
                            initial={{ width: 0 }}
                            animate={{ width: `${safeProgress}%` }}
                            transition={{
                                duration: 0.9,
                                delay: delay + 0.1,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        />
                    </div>
                    {progressLabel ? (
                        <p className="text-[11px] text-muted-foreground">
                            {progressLabel}
                        </p>
                    ) : null}
                </div>
            ) : hint ? (
                <p className="relative mt-3.5 truncate text-[11px] text-muted-foreground">
                    {hint}
                </p>
            ) : null}
        </motion.div>
    )
}
