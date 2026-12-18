'use client'

import { useEffect, useMemo, useState } from 'react'
import {
    Boxes,
    CalendarClock,
    Package,
    Truck,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'
import { getLotBreakdown } from './product-metrics'

interface ProductLotsProps {
    product: IProduto
}

type LotFilter = 'all' | 'active' | 'out'

function LotMiniStat({
    label,
    value,
    hint,
    accent,
}: {
    label: string
    value: React.ReactNode
    hint?: string
    accent?: string
}) {
    return (
        <div className="rounded-xl bg-muted/30 px-3 py-2.5 ring-1 ring-inset ring-border/60">
            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                {label}
            </p>
            <p className={cn('mt-1 text-sm font-semibold tabular-nums', accent)}>
                {value}
            </p>
            {hint ? (
                <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}

export function ProductLots({ product }: ProductLotsProps) {
    const [filter, setFilter] = useState<LotFilter>('all')

    useEffect(() => {
        setFilter('all')
    }, [product.id])

    const lots = useMemo(() => {
        const list = [...(product.lots || [])]
        return list.sort((a, b) => {
            const aOut = a.quantity <= 0 ? 1 : 0
            const bOut = b.quantity <= 0 ? 1 : 0
            if (aOut !== bOut) return aOut - bOut
            return (
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            )
        })
    }, [product.lots])

    const activeCount = lots.filter(lot => lot.quantity > 0).length
    const outCount = lots.length - activeCount
    const filteredLots = lots.filter(lot =>
        filter === 'all'
            ? true
            : filter === 'active'
              ? lot.quantity > 0
              : lot.quantity <= 0
    )

    const price = product.price || 0

    const filters: { key: LotFilter; label: string; count: number }[] = [
        { key: 'all', label: 'Todos', count: lots.length },
        { key: 'active', label: 'Com stock', count: activeCount },
        { key: 'out', label: 'Esgotados', count: outCount },
    ]

    return (
        <SectionCard
            title="Lotes e rastreio"
            description={
                lots.length > 0
                    ? `${lots.length} ${lots.length === 1 ? 'lote registado' : 'lotes registados'} · entrada, vendas e stock actual`
                    : 'Cada entrada de stock cria um lote com o seu custo'
            }
            icon={Boxes}
        >
            {lots.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed bg-muted/20 px-6 py-8 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                        <Package className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm font-medium">Sem lotes registados</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Ajuste o stock para registar a primeira entrada deste produto.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        {filters.map(item => (
                            <button
                                key={item.key}
                                type="button"
                                onClick={() => setFilter(item.key)}
                                aria-pressed={filter === item.key}
                                className={cn(
                                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                    filter === item.key
                                        ? 'border-primary/30 bg-primary/10 text-primary'
                                        : 'bg-background text-muted-foreground hover:text-foreground'
                                )}
                            >
                                {item.label}
                                <span
                                    className={cn(
                                        'rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums',
                                        filter === item.key
                                            ? 'bg-primary/15'
                                            : 'bg-muted'
                                    )}
                                >
                                    {item.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {filteredLots.length === 0 ? (
                        <div className="rounded-xl border border-dashed bg-muted/20 px-5 py-6 text-center text-xs text-muted-foreground">
                            Nenhum lote corresponde ao filtro seleccionado.
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredLots.map((lot, index) => {
                                const breakdown = getLotBreakdown(lot, price)
                                const expiryDate = lot.expiryAt
                                    ? new Date(lot.expiryAt)
                                    : null
                                const expired =
                                    expiryDate !== null &&
                                    !Number.isNaN(expiryDate.getTime()) &&
                                    expiryDate.getTime() < Date.now()
                                const lotPrice = lot.sallerPrice || price
                                const isOut = lot.quantity <= 0
                                const unitProfit = lotPrice - lot.unitCost
                                const profitMargin =
                                    lotPrice > 0 ? (unitProfit / lotPrice) * 100 : 0

                                return (
                                    <article
                                        key={lot.id}
                                        className="overflow-hidden rounded-2xl border bg-card shadow-xs"
                                    >
                                        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between">
                                            <div className="flex min-w-0 items-start gap-3">
                                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                                    <LayersIcon index={index} />
                                                </span>
                                                <div className="min-w-0">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <p className="font-mono text-xs font-semibold">
                                                            #{lot.id.slice(0, 10)}
                                                        </p>
                                                        {lot.expiryAt && expiryDate ? (
                                                            <span
                                                                className={cn(
                                                                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset',
                                                                    expired
                                                                        ? 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400'
                                                                        : 'bg-muted/40 text-muted-foreground ring-border'
                                                                )}
                                                            >
                                                                <CalendarClock className="size-3" />
                                                                {expired
                                                                    ? 'Expirado em '
                                                                    : 'Validade '}
                                                                {formatDateNotTime(lot.expiryAt)}
                                                            </span>
                                                        ) : null}
                                                    </div>

                                                    {breakdown.variants.length > 0 ? (
                                                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                                                            {breakdown.variants.map(variant => (
                                                                <span
                                                                    key={variant}
                                                                    className="rounded-full border bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                                                                >
                                                                    {variant}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="mt-1 text-[11px] text-muted-foreground">
                                                            Lote registado em{' '}
                                                            {formatDateNotTime(lot.createdAt)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex shrink-0 flex-wrap items-center gap-2">
                                                <span
                                                    className={cn(
                                                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                                                        isOut
                                                            ? 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400'
                                                            : 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400'
                                                    )}
                                                >
                                                    <span
                                                        className={cn(
                                                            'size-1.5 rounded-full',
                                                            isOut ? 'bg-rose-500' : 'bg-emerald-500'
                                                        )}
                                                    />
                                                    {isOut
                                                        ? 'Esgotado'
                                                        : `${lot.quantity} un. em stock`}
                                                </span>
                                            </div>
                                        </div>

                                        {breakdown.entered > 0 ? (
                                            <div className="px-4 pb-1">
                                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                                    <div
                                                        className={cn(
                                                            'h-full rounded-full transition-all',
                                                            isOut ? 'bg-rose-500' : 'bg-primary'
                                                        )}
                                                        style={{
                                                            width: `${breakdown.remainingRatio}%`,
                                                        }}
                                                    />
                                                </div>
                                                <p className="mt-1.5 text-[10px] text-muted-foreground">
                                                    Restam {Math.max(lot.quantity, 0)} de{' '}
                                                    {breakdown.entered} unidades da entrada inicial
                                                    {breakdown.sold > 0
                                                        ? ` · ${breakdown.sold} vendida(s)`
                                                        : ''}
                                                </p>
                                            </div>
                                        ) : null}

                                        <div className="grid grid-cols-2 gap-2 p-4 pt-3 sm:grid-cols-3 xl:grid-cols-5">
                                            <LotMiniStat
                                                label="Entrada total"
                                                value={`${breakdown.entered} un.`}
                                            />
                                            <LotMiniStat
                                                label="Vendido"
                                                value={`${breakdown.sold} un.`}
                                                hint={
                                                    breakdown.sold > 0
                                                        ? formatCurrency(breakdown.soldValue)
                                                        : undefined
                                                }
                                                accent={
                                                    breakdown.sold > 0
                                                        ? 'text-emerald-600 dark:text-emerald-400'
                                                        : undefined
                                                }
                                            />
                                            <LotMiniStat
                                                label="Com entregadores"
                                                value={`${breakdown.deliveryUnits} un.`}
                                                hint={
                                                    breakdown.deliveryUnits > 0
                                                        ? 'Stock fora da loja'
                                                        : undefined
                                                }
                                                accent={
                                                    breakdown.deliveryUnits > 0
                                                        ? 'text-sky-600 dark:text-sky-400'
                                                        : undefined
                                                }
                                            />
                                            <LotMiniStat
                                                label="Custo unitário"
                                                value={formatCurrency(lot.unitCost)}
                                                hint={`Custo do lote: ${formatCurrency(breakdown.totalCost)}`}
                                            />
                                            <LotMiniStat
                                                label="Lucro unitário"
                                                value={formatCurrency(unitProfit)}
                                                hint={
                                                    lotPrice > 0
                                                        ? `${profitMargin.toFixed(1)}% de margem`
                                                        : 'Preço de venda não definido'
                                                }
                                                accent={
                                                    unitProfit > 0
                                                        ? 'text-emerald-600 dark:text-emerald-400'
                                                        : unitProfit < 0
                                                          ? 'text-rose-600 dark:text-rose-400'
                                                          : undefined
                                                }
                                            />
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/20 px-4 py-2.5 text-[11px] text-muted-foreground">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Truck className="size-3.5" />
                                                {breakdown.deliveryUnits > 0
                                                    ? `${breakdown.deliveryUnits} un. com entregadores`
                                                    : 'Sem stock com entregadores'}
                                            </span>
                                            <span>
                                                Preço de venda do lote:{' '}
                                                <strong className="font-semibold text-foreground">
                                                    {formatCurrency(lotPrice)}
                                                </strong>
                                            </span>
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    )}
                </div>
            )}
        </SectionCard>
    )
}

function LayersIcon({ index }: { index: number }) {
    return (
        <span className="text-[11px] font-semibold tabular-nums">
            {String(index + 1).padStart(2, '0')}
        </span>
    )
}
