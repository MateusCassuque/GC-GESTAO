'use client'

import { motion } from 'framer-motion'
import { CalendarClock, MapPin, Package, UserRound } from 'lucide-react'
import { cn, formatCurrency, formatDate } from '@/lib/utils'
import type { IOrder } from '@/types'
import { deliveryStatusMeta, orderStatusMeta } from './partner-meta'

interface PartnerOrderCardProps {
    order: IOrder
    index?: number
    onView?: () => void
    showCustomer?: boolean
}

/** Cartão de encomenda usado na página de detalhe do membro. */
export function PartnerOrderCard({
    order,
    index = 0,
    onView,
    showCustomer = true,
}: PartnerOrderCardProps) {
    const status = orderStatusMeta(order.status)
    const deliveryStatus = order.delivery?.status
        ? deliveryStatusMeta(order.delivery.status)
        : null
    const items = order.items ?? []
    const units = items.reduce((acc, item) => acc + (item.quantity ?? 0), 0)
    const customerName = order.customer?.name

    return (
        <motion.button
            type="button"
            onClick={onView}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.35,
                delay: Math.min(index * 0.035, 0.25),
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={onView ? { y: -2 } : undefined}
            className={cn(
                'surface surface-hover group flex w-full flex-col gap-3 rounded-2xl p-4 text-left',
                onView ? 'cursor-pointer' : 'cursor-default'
            )}
        >
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="font-mono text-xs text-muted-foreground">
                        #{order.id.slice(-8)}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <CalendarClock className="size-3.5 shrink-0" />
                        {formatDate(order.createdAt)}
                    </p>
                </div>

                <div className="flex flex-col items-end gap-1">
                    <span
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset',
                            status.pill
                        )}
                    >
                        <span className={cn('size-1.5 rounded-full', status.dot)} />
                        {status.label}
                    </span>
                    {deliveryStatus ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                            <span
                                className={cn(
                                    'size-1.5 rounded-full',
                                    deliveryStatus.dot
                                )}
                            />
                            Entrega: {deliveryStatus.label}
                        </span>
                    ) : null}
                </div>
            </div>

            {showCustomer && customerName ? (
                <p className="flex items-center gap-2 text-sm font-medium">
                    <UserRound className="size-4 shrink-0 text-muted-foreground" />
                    <span className="truncate">{customerName}</span>
                </p>
            ) : null}

            {order.deliveryAddress ? (
                <p className="flex items-start gap-2 text-xs text-muted-foreground">
                    <MapPin className="mt-0.5 size-3.5 shrink-0" />
                    <span className="line-clamp-1">{order.deliveryAddress}</span>
                </p>
            ) : null}

            <div className="mt-auto flex items-end justify-between gap-2 border-t pt-3">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Package className="size-3.5 shrink-0" />
                    {units > 0
                        ? `${units} ${units === 1 ? 'artigo' : 'artigos'}`
                        : `${items.length} ${items.length === 1 ? 'item' : 'itens'}`}
                </span>
                <span className="text-sm font-semibold tabular-nums">
                    {formatCurrency(order.total || 0)}
                </span>
            </div>
        </motion.button>
    )
}
