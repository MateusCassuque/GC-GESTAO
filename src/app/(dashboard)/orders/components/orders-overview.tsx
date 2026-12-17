'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, animate, motion, useReducedMotion } from 'framer-motion'
import {
    CheckCircle2,
    ChevronDown,
    Clock,
    Coins,
    Eye,
    EyeOff,
    ListFilter,
    ShoppingBag,
    type LucideIcon,
} from 'lucide-react'
import { OrderStatus } from '@prisma/client'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency } from '@/lib/utils'
import { useOrderStore } from '@/store'

export const ORDER_STATUS_LIST: OrderStatus[] = [
    'PENDENTE',
    'CONFIRMADA',
    'EM_PREPARACAO',
    'PRONTA',
    'EM_ENTREGA',
    'ENTREGUE',
    'CANCELADA',
]

export const ORDER_STATUS_META: Record<
    OrderStatus,
    { label: string; dot: string; bar: string; soft: string }
> = {
    PENDENTE: {
        label: 'Pendente',
        dot: 'bg-amber-500',
        bar: 'bg-amber-500',
        soft: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
    },
    CONFIRMADA: {
        label: 'Confirmada',
        dot: 'bg-sky-500',
        bar: 'bg-sky-500',
        soft: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400',
    },
    EM_PREPARACAO: {
        label: 'Em preparação',
        dot: 'bg-violet-500',
        bar: 'bg-violet-500',
        soft: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-400',
    },
    PRONTA: {
        label: 'Pronta',
        dot: 'bg-emerald-500',
        bar: 'bg-emerald-500',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
    },
    EM_ENTREGA: {
        label: 'Em rota',
        dot: 'bg-orange-500',
        bar: 'bg-orange-500',
        soft: 'bg-orange-500/10 text-orange-700 ring-orange-500/20 dark:text-orange-400',
    },
    ENTREGUE: {
        label: 'Entregue',
        dot: 'bg-primary',
        bar: 'bg-primary',
        soft: 'bg-primary/10 text-primary ring-primary/20',
    },
    CANCELADA: {
        label: 'Cancelada',
        dot: 'bg-red-500',
        bar: 'bg-red-500',
        soft: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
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

interface MetricCardProps {
    label: string
    value: number
    icon: LucideIcon
    iconClass: string
    glowClass: string
    hint?: React.ReactNode
    format?: (value: number) => string
    delay?: number
    progress?: number
    progressClass?: string
}

function MetricCard({
    label,
    value,
    icon: Icon,
    iconClass,
    glowClass,
    hint,
    format,
    delay = 0,
    progress,
    progressClass = 'bg-primary',
}: MetricCardProps) {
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
                    glowClass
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
                        iconClass
                    )}
                >
                    <Icon className="size-[18px]" />
                </span>
            </div>

            {typeof progress === 'number' ? (
                <div className="relative mt-3.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                            className={cn('h-full rounded-full', progressClass)}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                            transition={{
                                duration: 0.9,
                                delay: delay + 0.15,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        />
                    </div>
                </div>
            ) : null}
        </motion.div>
    )
}

function OverviewSkeleton() {
    return (
        <div className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="surface rounded-2xl p-5">
                        <div className="flex items-start justify-between gap-3">
                            <div className="space-y-2.5">
                                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                                <div className="h-6 w-24 animate-pulse rounded bg-muted" />
                                <div className="h-3 w-32 animate-pulse rounded bg-muted" />
                            </div>
                            <div className="size-10 animate-pulse rounded-xl bg-muted" />
                        </div>
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-8">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="h-[74px] animate-pulse rounded-xl border bg-muted/40" />
                ))}
            </div>
        </div>
    )
}

interface OrdersOverviewProps {
    selectedStatus: string
    onSelectStatus: (status: OrderStatus | 'all') => void
}

export function OrdersOverview({ selectedStatus, onSelectStatus }: OrdersOverviewProps) {
    const KPi = useOrderStore(state => state.KPi)
    const isKpiLoading = useOrderStore(state => state.isKpiLoading)
    const [showKpi, setShowKpi] = useState(true)

    const statusCounts = useMemo(() => {
        const map = new Map<OrderStatus, number>()
        KPi?.ordersByStatus?.forEach(item => map.set(item.status, item._count))
        return map
    }, [KPi])

    if (isKpiLoading && !KPi) return <OverviewSkeleton />

    const totalOrders = KPi?.totalOrders ?? 0
    const averageTicket = KPi?.averageTicket ?? 0
    const delivered = statusCounts.get('ENTREGUE') ?? 0
    const cancelled = statusCounts.get('CANCELADA') ?? 0
    const inProgress = ORDER_STATUS_LIST
        .filter(status => status !== 'ENTREGUE' && status !== 'CANCELADA')
        .reduce((acc, status) => acc + (statusCounts.get(status) ?? 0), 0)
    const deliveredPercent = totalOrders > 0 ? (delivered / totalOrders) * 100 : 0

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-end">
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowKpi((value) => !value)}
                    aria-expanded={showKpi}
                    aria-controls="orders-kpi-grid"
                    className="h-7 rounded-full px-3 text-xs text-muted-foreground hover:text-foreground"
                >
                    {showKpi ? (
                        <EyeOff className="mr-1.5 size-3.5" />
                    ) : (
                        <Eye className="mr-1.5 size-3.5" />
                    )}
                    {showKpi ? 'Ocultar KPIs' : 'Mostrar KPIs'}
                    <ChevronDown
                        className={cn(
                            'ml-1 size-3.5 transition-transform duration-300',
                            showKpi && 'rotate-180'
                        )}
                    />
                </Button>
            </div>

            <AnimatePresence initial={false}>
                {showKpi ? (
                    <motion.div
                        id="orders-kpi-grid"
                        key="orders-kpi-grid"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                    >
                        <div className="grid gap-3 pb-0.5 sm:grid-cols-2 lg:grid-cols-4">
                            <MetricCard
                                label="Total de pedidos"
                                value={totalOrders}
                                icon={ShoppingBag}
                                iconClass="bg-sky-500/12 text-sky-600 ring-sky-500/20 dark:text-sky-400"
                                glowClass="bg-sky-500/12"
                                hint="Todos os pedidos registados na loja"
                                delay={0.05}
                            />

                            <MetricCard
                                label="Ticket médio"
                                value={averageTicket}
                                format={formatCurrency}
                                icon={Coins}
                                iconClass="bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400"
                                glowClass="bg-emerald-500/12"
                                hint="Valor médio por pedido"
                                delay={0.1}
                            />

                            <MetricCard
                                label="Entregues"
                                value={delivered}
                                icon={CheckCircle2}
                                iconClass="bg-violet-500/12 text-violet-600 ring-violet-500/20 dark:text-violet-400"
                                glowClass="bg-violet-500/12"
                                hint={`${deliveredPercent.toFixed(0)}% do total de pedidos`}
                                progress={deliveredPercent}
                                progressClass="bg-violet-500"
                                delay={0.15}
                            />

                            <MetricCard
                                label="Em andamento"
                                value={inProgress}
                                icon={Clock}
                                iconClass="bg-amber-500/12 text-amber-600 ring-amber-500/20 dark:text-amber-400"
                                glowClass="bg-amber-500/12"
                                hint={
                                    cancelled > 0
                                        ? `${cancelled} ${cancelled === 1 ? 'pedido cancelado' : 'pedidos cancelados'}`
                                        : 'Pedidos por preparar ou entregar'
                                }
                                delay={0.2}
                            />
                        </div>
                    </motion.div>
                ) : null}
            </AnimatePresence>

            {/* Filtro rápido por estado */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-8">
                <button
                    type="button"
                    onClick={() => onSelectStatus('all')}
                    aria-pressed={selectedStatus === 'all'}
                    className={cn(
                        'group relative overflow-hidden rounded-xl border bg-card px-3 py-3 text-left transition-all duration-200',
                        selectedStatus === 'all'
                            ? 'border-primary/40 bg-primary/[0.05] shadow-[var(--shadow-card)]'
                            : 'hover:-translate-y-px hover:border-border hover:shadow-sm'
                    )}
                >
                    <span className="block text-xl font-semibold leading-none tabular-nums">
                        {totalOrders}
                    </span>
                    <span className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                        <ListFilter className={cn('size-3.5', selectedStatus === 'all' ? 'text-primary' : '')} />
                        <span className="truncate">Todos</span>
                    </span>
                </button>

                {ORDER_STATUS_LIST.map(status => {
                    const meta = ORDER_STATUS_META[status]
                    const count = statusCounts.get(status) ?? 0
                    const active = selectedStatus === status

                    return (
                        <button
                            key={status}
                            type="button"
                            onClick={() => onSelectStatus(status)}
                            aria-pressed={active}
                            className={cn(
                                'group relative overflow-hidden rounded-xl border bg-card px-3 py-3 text-left transition-all duration-200',
                                active
                                    ? 'border-primary/40 bg-primary/[0.05] shadow-[var(--shadow-card)]'
                                    : 'hover:-translate-y-px hover:border-border hover:shadow-sm'
                            )}
                        >
                            <span
                                className={cn(
                                    'absolute inset-y-0 left-0 w-0.5 transition-opacity',
                                    meta.bar,
                                    active ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'
                                )}
                            />
                            <span className="block text-xl font-semibold leading-none tabular-nums">
                                {count}
                            </span>
                            <span className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                <span className={cn('size-1.5 shrink-0 rounded-full', meta.dot)} />
                                <span className="truncate">{meta.label}</span>
                            </span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
