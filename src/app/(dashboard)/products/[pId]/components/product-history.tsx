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
import type { ProductMetrics } from './product-metrics'

interface ProductHistoryProps {
    metrics: ProductMetrics
}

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

export function ProductHistory({ metrics }: ProductHistoryProps) {
    const [showAll, setShowAll] = useState(false)
    const movements = metrics.movements
    const visible = showAll ? movements : movements.slice(0, 8)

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
                    <ol className="divide-y overflow-hidden rounded-xl border bg-background">
                        {visible.map(movement => {
                            const isIn = movement.type === 'IN' || movement.quantity > 0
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

                    {movements.length > 8 ? (
                        <div className="flex justify-center">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAll(value => !value)}
                            >
                                {showAll
                                    ? 'Mostrar menos'
                                    : `Ver os ${movements.length} movimentos`}
                            </Button>
                        </div>
                    ) : null}
                </div>
            )}
        </SectionCard>
    )
}
