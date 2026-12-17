'use client'

import { Truck, UserRound } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn, formatDateNotTime } from '@/lib/utils'
import type { ProductMetrics } from './product-metrics'

interface ProductDeliveriesProps {
    metrics: ProductMetrics
}

const STATUS_LABELS: Record<string, { label: string; tone: string }> = {
    ATIVO: {
        label: 'Activo',
        tone: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    },
    ESGOTADO: {
        label: 'Esgotado',
        tone: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
    },
    DEVOLVIDO: {
        label: 'Devolvido',
        tone: 'bg-muted text-muted-foreground ring-border',
    },
}

export function ProductDeliveries({ metrics }: ProductDeliveriesProps) {
    const { couriers, deliveries } = metrics

    return (
        <SectionCard
            title="Stock com entregadores"
            description={
                deliveries.length > 0
                    ? `${metrics.deliveryUnits} un. distribuídas por ${couriers.length} ${couriers.length === 1 ? 'entregador' : 'entregadores'}`
                    : 'Unidades actualmente fora da loja'
            }
            icon={Truck}
        >
            {deliveries.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed bg-muted/20 px-5 py-7 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                        <Truck className="size-5" />
                    </span>
                    <div>
                        <p className="text-sm font-medium">Sem stock com entregadores</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            Este produto não tem unidades atribuídas actualmente.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="space-y-2">
                        {couriers.map(courier => (
                            <div
                                key={courier.deliveryManId}
                                className="rounded-xl border bg-background p-3"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600 ring-1 ring-inset ring-violet-500/20 dark:text-violet-400">
                                            <UserRound className="size-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium">
                                                {courier.deliveryManName ||
                                                    `Entregador #${courier.deliveryManId.slice(0, 8)}`}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {courier.lots}{' '}
                                                {courier.lots === 1
                                                    ? 'atribuição activa'
                                                    : 'atribuições activas'}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold text-violet-600 ring-1 ring-inset ring-violet-500/20 tabular-nums dark:text-violet-400">
                                        {courier.remaining} un.
                                    </span>
                                </div>
                                <div className="mt-2.5 grid grid-cols-3 gap-2 border-t pt-2.5 text-[11px]">
                                    <div>
                                        <p className="text-muted-foreground">Atribuído</p>
                                        <p className="mt-0.5 font-medium tabular-nums">
                                            {courier.assigned} un.
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Vendido</p>
                                        <p className="mt-0.5 font-medium tabular-nums">
                                            {courier.sold} un.
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Em posse</p>
                                        <p className="mt-0.5 font-medium tabular-nums">
                                            {courier.remaining} un.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            Atribuições por lote
                        </p>
                        <ul className="divide-y overflow-hidden rounded-xl border bg-background">
                            {deliveries.map(delivery => {
                                const status = STATUS_LABELS[delivery.status] || {
                                    label: delivery.status,
                                    tone: 'bg-muted text-muted-foreground ring-border',
                                }
                                return (
                                    <li
                                        key={delivery.id}
                                        className="space-y-1.5 px-3.5 py-3"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="truncate text-xs font-medium">
                                                {delivery.deliveryManName ||
                                                    `Entregador #${delivery.deliveryManId.slice(0, 8)}`}
                                            </p>
                                            <span
                                                className={cn(
                                                    'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset',
                                                    status.tone
                                                )}
                                            >
                                                {status.label}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                                            {delivery.lotId ? (
                                                <span className="font-mono">
                                                    Lote #{delivery.lotId.slice(0, 8)}
                                                </span>
                                            ) : null}
                                            <span>
                                                {delivery.quantityRemaining} em posse de{' '}
                                                {delivery.quantityAssigned}
                                            </span>
                                            <span>{delivery.quantitySold} vendida(s)</span>
                                            <span>
                                                {formatDateNotTime(delivery.createdAt)}
                                            </span>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            )}
        </SectionCard>
    )
}
