'use client'

import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'

const TONES = {
    primary: {
        icon: 'bg-primary/10 text-primary ring-primary/15',
        glow: 'bg-primary/20',
    },
    emerald: {
        icon: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/15 dark:text-emerald-400',
        glow: 'bg-emerald-500/20',
    },
    amber: {
        icon: 'bg-amber-500/10 text-amber-600 ring-amber-500/15 dark:text-amber-400',
        glow: 'bg-amber-500/20',
    },
    rose: {
        icon: 'bg-rose-500/10 text-rose-600 ring-rose-500/15 dark:text-rose-400',
        glow: 'bg-rose-500/20',
    },
    sky: {
        icon: 'bg-sky-500/10 text-sky-600 ring-sky-500/15 dark:text-sky-400',
        glow: 'bg-sky-500/20',
    },
    violet: {
        icon: 'bg-violet-500/10 text-violet-600 ring-violet-500/15 dark:text-violet-400',
        glow: 'bg-violet-500/20',
    },
} as const

export type FinanceTone = keyof typeof TONES

function AnimatedNumber({
    value,
    format,
}: {
    value: number
    format: (value: number) => string
}) {
    const reduceMotion = useReducedMotion()
    const [display, setDisplay] = useState(reduceMotion ? value : 0)

    useEffect(() => {
        if (reduceMotion || !Number.isFinite(value)) {
            setDisplay(Number.isFinite(value) ? value : 0)
            return
        }

        const controls = animate(0, value, {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setDisplay(latest),
        })

        return () => controls.stop()
    }, [value, reduceMotion])

    return <>{format(Number.isFinite(display) ? display : 0)}</>
}

interface FinanceMetricCardProps {
    label: string
    value: number
    icon: LucideIcon
    tone?: FinanceTone
    hint?: React.ReactNode
    format?: (value: number) => string
    delay?: number
    className?: string
}

/**
 * Cartão de indicador financeiro no mesmo padrão visual dos KPIs do painel.
 */
export function FinanceMetricCard({
    label,
    value,
    icon: Icon,
    tone = 'primary',
    hint,
    format,
    delay = 0,
    className,
}: FinanceMetricCardProps) {
    const toneConfig = TONES[tone]
    const formatValue = format ?? formatCurrency

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2 }}
            className={cn('surface surface-hover group relative overflow-hidden rounded-2xl p-5', className)}
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100',
                    toneConfig.glow
                )}
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {label}
                    </p>
                    <p className="mt-2.5 truncate text-[1.45rem] font-semibold leading-none tracking-tight tabular-nums">
                        <AnimatedNumber value={Number(value) || 0} format={formatValue} />
                    </p>
                    {hint ? (
                        <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{hint}</p>
                    ) : null}
                </div>

                <span
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-105',
                        toneConfig.icon
                    )}
                >
                    <Icon className="size-[18px]" />
                </span>
            </div>
        </motion.div>
    )
}
