'use client'

import { useEffect, useState } from 'react'
import { animate, motion, useReducedMotion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
    AlertTriangle,
    ArrowDownToLine,
    Boxes,
    CircleDollarSign,
    PackageCheck,
    TrendingUp,
} from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { IProduto } from '@/types'

type Accent = 'sky' | 'violet' | 'emerald' | 'rose' | 'cyan' | 'amber'

const ACCENTS: Record<
    Accent,
    { icon: string; bar: string; glow: string; value: string; ring: string }
> = {
    sky: {
        icon: 'bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400',
        bar: 'bg-sky-500',
        glow: 'bg-sky-500/12',
        value: 'text-sky-600 dark:text-sky-400',
        ring: 'ring-sky-500/30',
    },
    violet: {
        icon: 'bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400',
        bar: 'bg-violet-500',
        glow: 'bg-violet-500/12',
        value: 'text-violet-600 dark:text-violet-400',
        ring: 'ring-violet-500/30',
    },
    emerald: {
        icon: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        glow: 'bg-emerald-500/12',
        value: 'text-emerald-600 dark:text-emerald-400',
        ring: 'ring-emerald-500/30',
    },
    rose: {
        icon: 'bg-rose-500/12 text-rose-600 ring-rose-500/20 dark:text-rose-400',
        bar: 'bg-rose-500',
        glow: 'bg-rose-500/12',
        value: 'text-rose-600 dark:text-rose-400',
        ring: 'ring-rose-500/30',
    },
    cyan: {
        icon: 'bg-cyan-500/12 text-cyan-600 ring-cyan-500/20 dark:text-cyan-400',
        bar: 'bg-cyan-500',
        glow: 'bg-cyan-500/12',
        value: 'text-cyan-600 dark:text-cyan-400',
        ring: 'ring-cyan-500/30',
    },
    amber: {
        icon: 'bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400',
        bar: 'bg-amber-500',
        glow: 'bg-amber-500/12',
        value: 'text-amber-600 dark:text-amber-400',
        ring: 'ring-amber-500/30',
    },
}

function AnimatedNumber({
    value,
    format,
}: {
    value: number
    format?: (value: number) => string
}) {
    const reduceMotion = useReducedMotion()
    const [display, setDisplay] = useState(reduceMotion ? value : 0)

    useEffect(() => {
        if (reduceMotion || !Number.isFinite(value)) {
            setDisplay(Number.isFinite(value) ? value : 0)
            return
        }

        const controls = animate(0, value, {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => setDisplay(latest),
        })

        return () => controls.stop()
    }, [value, reduceMotion])

    return (
        <>
            {format
                ? format(display)
                : Math.round(display).toLocaleString('pt-PT')}
        </>
    )
}

interface StockStatCardProps {
    label: string
    value: number
    icon: LucideIcon
    accent: Accent
    hint?: React.ReactNode
    format?: (value: number) => string
    delay?: number
    progress?: number
    progressLabel?: string
    onClick?: () => void
    active?: boolean
}

function StockStatCard({
    label,
    value,
    icon: Icon,
    accent,
    hint,
    format,
    delay = 0,
    progress,
    progressLabel,
    onClick,
    active,
}: StockStatCardProps) {
    const a = ACCENTS[accent]

    const inner = (
        <>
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

                    <p className="mt-2.5 truncate text-[1.55rem] font-semibold leading-none tracking-tight tabular-nums">
                        <AnimatedNumber value={value} format={format} />
                    </p>

                    {hint ? (
                        <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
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
                        <p className="text-[11px] text-muted-foreground">
                            {progressLabel}
                        </p>
                    ) : null}
                </div>
            ) : null}
        </>
    )

    const classes = cn(
        'surface surface-hover group relative overflow-hidden rounded-2xl p-5 text-left',
        onClick ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring' : '',
        active ? cn('ring-2', a.ring) : ''
    )

    if (onClick) {
        return (
            <motion.button
                type="button"
                onClick={onClick}
                aria-pressed={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className={classes}
            >
                {inner}
            </motion.button>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            className={classes}
        >
            {inner}
        </motion.div>
    )
}

function StockKpiSkeleton() {
    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="surface rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-3">
                        <div className="space-y-2.5">
                            <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                            <div className="h-6 w-28 animate-pulse rounded bg-muted" />
                            <div className="h-3 w-36 animate-pulse rounded bg-muted" />
                        </div>
                        <div className="size-10 animate-pulse rounded-xl bg-muted" />
                    </div>
                </div>
            ))}
        </div>
    )
}

interface StockKpisProps {
    products: IProduto[]
    lowStockOnly: boolean
    onToggleLowStock: () => void
}

export function StockKpis({ products, lowStockOnly, onToggleLowStock }: StockKpisProps) {
    const { KPI, loading } = useDashboardStore()
    const stock = KPI?.stock?.data

    if (loading && !KPI) return <StockKpiSkeleton />

    const totalProducts = stock?.totalProducts ?? products.length
    const activeCount = products.filter(p => p.isActive).length
    const inactiveCount = products.length - activeCount
    const lowStockCount = products.filter(p => p.stock <= p.slowStock).length
    const totalUnits = stock?.totalStock ?? products.reduce((acc, p) => acc + p.stock, 0)
    const storeStock = stock?.storeStock ?? 0
    const deliveryStock = stock?.deliveryStock ?? 0
    const stockValue = stock?.receitas ?? products.reduce((acc, p) => acc + (p.price || 0) * p.stock, 0)
    const totalEntrada = stock?.totalEntrada ?? 0
    const totalSalles = stock?.totalSalles ?? 0
    const totalSallesValue = stock?.totalSallesValue ?? 0
    const lowStockPercent = totalProducts > 0 ? (lowStockCount / totalProducts) * 100 : 0

    const topProduct = KPI?.sales?.data?.topProducts?.[0]
    const hasTopProduct = !!topProduct?._sum?.quantity
    const topProductName = hasTopProduct
        ? products.find(p => p.id === topProduct?.productId)?.name
        : undefined

    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <StockStatCard
                label="Produtos"
                value={totalProducts}
                icon={Boxes}
                accent="sky"
                hint={`${activeCount} activos · ${inactiveCount} inactivos`}
                delay={0.05}
            />

            <StockStatCard
                label="Unidades em stock"
                value={totalUnits}
                icon={PackageCheck}
                accent="violet"
                hint={
                    totalUnits > 0
                        ? `Loja: ${storeStock} · Entregadores: ${deliveryStock}`
                        : 'Sem unidades disponíveis'
                }
                delay={0.1}
            />

            <StockStatCard
                label="Valor do inventário"
                value={stockValue}
                format={formatCurrency}
                icon={CircleDollarSign}
                accent="emerald"
                hint={
                    stock?.lucros !== undefined
                        ? `Lucro potencial: ${formatCurrency(stock.lucros)}`
                        : 'Valor de venda do stock actual'
                }
                delay={0.15}
            />

            <StockStatCard
                label="Stock baixo"
                value={lowStockCount}
                icon={AlertTriangle}
                accent="rose"
                onClick={onToggleLowStock}
                active={lowStockOnly}
                hint={
                    lowStockCount > 0
                        ? lowStockOnly
                            ? 'A mostrar apenas produtos críticos · clique para limpar'
                            : 'Produtos no limite mínimo · clique para filtrar'
                        : 'Todos os produtos têm stock suficiente'
                }
                progress={lowStockPercent}
                progressLabel={
                    totalProducts > 0
                        ? `${lowStockCount} de ${totalProducts} produtos precisam de reposição`
                        : undefined
                }
                delay={0.2}
            />

            <StockStatCard
                label="Entradas"
                value={totalEntrada}
                icon={ArrowDownToLine}
                accent="cyan"
                hint="Unidades recebidas na loja"
                delay={0.25}
            />

            <StockStatCard
                label="Vendidas"
                value={totalSalles}
                icon={TrendingUp}
                accent="amber"
                hint={
                    <>
                        {formatCurrency(totalSallesValue)}
                        {hasTopProduct ? (
                            <span className="block truncate">
                                Mais vendido: {topProductName || 'Produto'} ({topProduct?._sum?.quantity})
                            </span>
                        ) : null}
                    </>
                }
                delay={0.3}
            />
        </div>
    )
}
