'use client'

import { useEffect, useId, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import {
    ArrowDownRight,
    ArrowUpRight,
    Minus,
    type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type Accent = 'emerald' | 'sky' | 'violet' | 'amber' | 'rose' | 'blue'

const ACCENTS: Record<
    Accent,
    { icon: string; bar: string; spark: string; glow: string; trend: string }
> = {
    emerald: {
        icon: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        spark: '#10b981',
        glow: 'bg-emerald-500/10',
        trend: 'text-emerald-600 dark:text-emerald-400',
    },
    sky: {
        icon: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        bar: 'bg-sky-500',
        spark: '#0ea5e9',
        glow: 'bg-sky-500/10',
        trend: 'text-sky-600 dark:text-sky-400',
    },
    violet: {
        icon: 'bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        bar: 'bg-violet-500',
        spark: '#8b5cf6',
        glow: 'bg-violet-500/10',
        trend: 'text-violet-600 dark:text-violet-400',
    },
    amber: {
        icon: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        bar: 'bg-amber-500',
        spark: '#f59e0b',
        glow: 'bg-amber-500/10',
        trend: 'text-amber-600 dark:text-amber-400',
    },
    rose: {
        icon: 'bg-rose-500/12 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        bar: 'bg-rose-500',
        spark: '#f43f5e',
        glow: 'bg-rose-500/10',
        trend: 'text-rose-600 dark:text-rose-400',
    },
    blue: {
        icon: 'bg-blue-500/12 text-blue-600 ring-blue-500/20 dark:text-blue-400',
        bar: 'bg-blue-500',
        spark: '#3b82f6',
        glow: 'bg-blue-500/10',
        trend: 'text-blue-600 dark:text-blue-400',
    },
}

interface AnimatedNumberProps {
    value: number
    format?: (value: number) => string
    duration?: number
    className?: string
}

/** Número que "conta" até ao valor — dá vida às métricas. */
export function AnimatedNumber({
    value,
    format,
    duration = 0.9,
    className,
}: AnimatedNumberProps) {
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

interface SparklineProps {
    data: number[]
    stroke: string
    className?: string
}

/** Mini-gráfico desenhado à mão (SVG) para acompanhar os KPIs. */
export function Sparkline({ data, stroke, className }: SparklineProps) {
    const gradientId = useId().replace(/:/g, '')
    const reduceMotion = useReducedMotion()

    const series = data.filter((value) => Number.isFinite(value))
    if (series.length < 2) return null

    const width = 120
    const height = 36
    const min = Math.min(...series)
    const max = Math.max(...series)
    const range = max - min || 1

    const points = series.map((value, index) => {
        const x = (index / (series.length - 1)) * width
        const y = height - ((value - min) / range) * (height - 6) - 3
        return [x, y] as const
    })

    const line = points
        .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`)
        .join(' ')

    const area = `${line} L${width},${height} L0,${height} Z`

    return (
        <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            className={cn('h-10 w-full overflow-visible', className)}
            aria-hidden
        >
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={stroke} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={stroke} stopOpacity={0} />
                </linearGradient>
            </defs>

            <path d={area} fill={`url(#${gradientId})`} />

            <motion.path
                d={line}
                fill="none"
                stroke={stroke}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
        </svg>
    )
}

interface KpiCardProps {
    label: string
    value: number
    format?: (value: number) => string
    icon: LucideIcon
    accent?: Accent
    /** Variação percentual face ao período anterior. */
    trend?: number | null
    trendLabel?: string
    hint?: React.ReactNode
    progress?: number
    progressLabel?: string
    spark?: number[]
    delay?: number
}

export function KpiCard({
    label,
    value,
    format,
    icon: Icon,
    accent = 'sky',
    trend,
    trendLabel,
    hint,
    progress,
    progressLabel,
    spark,
    delay = 0,
}: KpiCardProps) {
    const a = ACCENTS[accent]
    const hasTrend = trend !== null && trend !== undefined && Number.isFinite(trend)
    const positive = (trend ?? 0) >= 0
    const neutral = Math.abs(trend ?? 0) < 0.05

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

                    <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                        <span className="truncate text-[1.7rem] font-semibold leading-none tracking-tight tabular-nums">
                            <AnimatedNumber value={value} format={format} />
                        </span>

                        {hasTrend ? (
                            <span
                                className={cn(
                                    'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset',
                                    neutral
                                        ? 'bg-muted text-muted-foreground ring-border'
                                        : positive
                                            ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400'
                                            : 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400'
                                )}
                            >
                                {neutral ? (
                                    <Minus className="size-3" />
                                ) : positive ? (
                                    <ArrowUpRight className="size-3" />
                                ) : (
                                    <ArrowDownRight className="size-3" />
                                )}
                                {Math.abs(trend).toLocaleString('pt-PT', {
                                    maximumFractionDigits: 1,
                                })}
                                %
                            </span>
                        ) : null}
                    </div>

                    {hint ? (
                        <p className="mt-2 line-clamp-1 text-xs text-muted-foreground">
                            {hint}
                        </p>
                    ) : null}
                </div>

                <span
                    className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1',
                        a.icon,
                        'transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary/40'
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
                            transition={{ duration: 0.9, delay: delay + 0.15, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </div>
                    {progressLabel ? (
                        <p className="text-[11px] text-muted-foreground">{progressLabel}</p>
                    ) : null}
                </div>
            ) : null}

            {hasTrend && trendLabel ? (
                <p className="relative mt-2 text-[11px] text-muted-foreground">{trendLabel}</p>
            ) : null}

            {spark && spark.length > 1 ? (
                <div className="relative -mx-1 mt-3">
                    <Sparkline data={spark} stroke={a.spark} />
                    <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground/70">
                        Últimos 7 dias
                    </p>
                </div>
            ) : null}
        </motion.div>
    )
}
