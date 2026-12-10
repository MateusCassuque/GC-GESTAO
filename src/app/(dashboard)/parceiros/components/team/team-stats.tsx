'use client'

import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type Accent = 'sky' | 'emerald' | 'amber' | 'violet' | 'rose'

const ACCENTS: Record<
    Accent,
    { icon: string; bar: string; glow: string; value: string }
> = {
    sky: {
        icon: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        bar: 'bg-sky-500',
        glow: 'bg-sky-500/12',
        value: 'text-sky-600 dark:text-sky-400',
    },
    emerald: {
        icon: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        glow: 'bg-emerald-500/12',
        value: 'text-emerald-600 dark:text-emerald-400',
    },
    amber: {
        icon: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        bar: 'bg-amber-500',
        glow: 'bg-amber-500/12',
        value: 'text-amber-600 dark:text-amber-400',
    },
    violet: {
        icon: 'bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        bar: 'bg-violet-500',
        glow: 'bg-violet-500/12',
        value: 'text-violet-600 dark:text-violet-400',
    },
    rose: {
        icon: 'bg-rose-500/12 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        bar: 'bg-rose-500',
        glow: 'bg-rose-500/12',
        value: 'text-rose-600 dark:text-rose-400',
    },
}

interface AnimatedCountProps {
    value: number
    format?: (value: number) => string
    duration?: number
    className?: string
}

/** Número que conta até ao valor final, para dar vida às métricas. */
export function AnimatedCount({
    value,
    format,
    duration = 0.9,
    className,
}: AnimatedCountProps) {
    const reduceMotion = useReducedMotion()
    const [display, setDisplay] = useState(reduceMotion ? value : 0)

    useEffect(() => {
        if (reduceMotion || !Number.isFinite(value)) {
            setDisplay(value)
            return
        }

        const controls = animate(0, value, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setDisplay(latest),
        })

        return () => controls.stop()
    }, [value, duration, reduceMotion])

    const formatted = format
        ? format(display)
        : Math.round(display).toLocaleString('pt-PT')

    return <span className={className}>{formatted}</span>
}

interface TeamStatCardProps {
    label: string
    value: number
    icon: LucideIcon
    accent?: Accent
    hint?: React.ReactNode
    progress?: number
    progressLabel?: string
    delay?: number
}

export function TeamStatCard({
    label,
    value,
    icon: Icon,
    accent = 'sky',
    hint,
    progress,
    progressLabel,
    delay = 0,
}: TeamStatCardProps) {
    const a = ACCENTS[accent]

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className="surface surface-hover group relative overflow-hidden rounded-2xl p-5"
        >
            <div
                aria-hidden
                className={cn(
                    'pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100',
                    a.glow
                )}
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        {label}
                    </p>

                    <p className="mt-2.5 text-[1.7rem] font-semibold leading-none tracking-tight tabular-nums">
                        <AnimatedCount value={value} />
                    </p>

                    {hint ? (
                        <p className="mt-2 line-clamp-1 text-xs text-muted-foreground">
                            {hint}
                        </p>
                    ) : null}
                </div>

                <span
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary/40',
                        a.icon
                    )}
                >
                    <Icon className="size-[18px]" />
                </span>
            </div>

            {typeof progress === 'number' ? (
                <div className="relative mt-3.5 space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                            className={cn('h-full rounded-full', a.bar)}
                            initial={{ width: 0 }}
                            animate={{
                                width: `${Math.min(100, Math.max(0, progress))}%`,
                            }}
                            transition={{
                                duration: 0.9,
                                delay: delay + 0.15,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        />
                    </div>
                    {progressLabel ? (
                        <p className="text-[11px] text-muted-foreground">{progressLabel}</p>
                    ) : null}
                </div>
            ) : null}
        </motion.div>
    )
}
