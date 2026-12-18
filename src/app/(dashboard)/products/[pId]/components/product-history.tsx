'use client'

import { useState } from 'react'
import {
    ArrowDownLeft,
    ArrowUpRight,
    Boxes,
    History,
    ReceiptText,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { Button } from '@/components/ui/button'
import { cn, formatDate } from '@/lib/utils'
import { stockReasonLabel } from '../../components/product-utils'
import type { ProductMetrics, ProductMovement } from './product-metrics'

interface ProductHistoryProps {
    metrics: ProductMetrics
}

type MovementFilter = 'all' | 'in' | 'out'

const REASON_ICON_TONE: Record<string, string> = {
    PRODUCT_ENTRY: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    ADJUSTMENT: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
    ORDER_CREATE: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
    ORDER_CANCEL: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
    DELIVERY_ASSIGN: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
    DELIVERY_TRANSFER: 'bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400',
    DELIVERY_RETURN: 'bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400',
    DELIVERY_SALLE: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
}

const isIncomingMovement = (movement: ProductMovement) =>
    movement.type === 'IN' || movement.quantity > 0

export function ProductHistory({ metrics }: ProductHistoryProps) {
    const [showAll, setShowAll] = useState(false)
    const [filter, setFilter] = useState<MovementFilter>('all')
    const movements = metrics.movements

    const incomingCount = movements.filter(isIncomingMovement).length
    const outgoingCount = movements.length - incomingCount

    const filteredMovements = movements.filter(movement =>
        filter === 'all'
            ? true
            : filter === 'in'
              ? isIncomingMovement(movement)
              : !isIncomingMovement(movement)
    )

    const visible = showAll
        ? filteredMovements
        : filteredMovements.slice(0, 8)

    const filters: { key: MovementFilter; label: string; count: number }[] = [
        { key: 'all', label: 'Todos', count: movements.length },
        { key: 'in', label: 'Entradas', count: incomingCount },
        { key: 'out', label: 'Saídas', count: outgoingCount },
    ]

    return (
        <SectionCard
            title="Histórico de movimentos"
            description={
                movements.length > 0
                    ? `${movements.length} ${movements.length === 1 ? 'movimento registado' : 'movimentos registados'} em todos os lotes`
                    : 'Entradas, vendas e ajustes de stock do produto'
            }
            icon={History}
        >
            {movements.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed bg-muted/20 px-6 py-8 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                        <History className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm font-medium">Sem movimentos registados</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Os movimentos de entrada, venda e ajuste aparecem aqui.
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
                                onClick={() => {
                                    setFilter(item.key)
                                    setShowAll(false)
                                }}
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

                    {visible.length === 0 ? (
                        <div className="rounded-xl border border-dashed bg-muted/20 px-5 py-6 text-center text-xs text-muted-foreground">
                            Nenhum movimento corresponde ao filtro seleccionado.
                        </div>
                    ) : (
                        <ol className="divide-y overflow-hidden rounded-xl border bg-background">
                            {visible.map(movement => {
                                const isIn = isIncomingMovement(movement)
                                const absoluteQuantity = Math.abs(movement.quantity)
                                const tone =
                                    REASON_ICON_TONE[movement.reason] ||
                                    'bg-muted text-muted-foreground ring-border'

                                return (
                                    <li
                                        key={movement.id}
                                        className="flex items-start gap-3 px-3.5 py-3 transition-colors hover:bg-muted/20"
                                    >
                                        <span
                                            className={cn(
                                                'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                                                tone
                                            )}
                                        >
                                            {isIn ? (
                                                <ArrowDownLeft className="size-4" />
                                            ) : (
                                                <ArrowUpRight className="size-4" />
                                            )}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium leading-tight">
                                                {stockReasonLabel(movement.reason)}
                                            </p>
                                            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-muted-foreground">
                                                <span>{formatDate(movement.createdAt)}</span>
                                                {movement.lotId ? (
                                                    <span className="inline-flex items-center gap-1">
                                                        <Boxes className="size-3" />
                                                        Lote #{movement.lotId.slice(0, 8)}
                                                    </span>
                                                ) : null}
                                                {movement.orderId ? (
                                                    <span className="inline-flex items-center gap-1">
                                                        <ReceiptText className="size-3" />
                                                        Pedido #{movement.orderId.slice(0, 8)}
                                                    </span>
                                                ) : null}
                                            </div>
                                        </div>

                                        <span
                                            className={cn(
                                                'shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums ring-1 ring-inset',
                                                absoluteQuantity === 0
                                                    ? 'bg-muted text-muted-foreground ring-border'
                                                    : isIn
                                                      ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400'
                                                      : 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400'
                                            )}
                                        >
                                            {isIn ? '+' : '−'}
                                            {absoluteQuantity} un.
                                        </span>
                                    </li>
                                )
                            })}
                        </ol>
                    )}

                    {filteredMovements.length > 8 ? (
                        <div className="flex justify-center">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAll(value => !value)}
                            >
                                {showAll
                                    ? 'Mostrar menos'
                                    : `Ver ${filteredMovements.length - 8} ${
                                          filteredMovements.length - 8 === 1
                                              ? 'movimento adicional'
                                              : 'movimentos adicionais'
                                      }`}
                            </Button>
                        </div>
                    ) : null}
                </div>
            )}
        </SectionCard>
    )
}
