'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Inbox, MapPin, Truck } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderWithRelations } from '@/types'
import { formatCurrency, cn } from '@/lib/utils'
import { OrderModal } from '../../../orders/components/OrderModal/OrderModal'
import { orderStatusMeta, orderStatusPill, timeAgo } from './chart-utils'

interface RecentOrdersCardProps {
    orders?: OrderWithRelations[]
    className?: string
}

function initials(name?: string | null) {
    if (!name) return '?'
    const parts = name.trim().split(/\s+/).filter(Boolean)
    if (!parts.length) return '?'
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function RecentOrdersCard({ orders = [], className }: RecentOrdersCardProps) {
    const { openViewModal } = useOrderModal()
    const list = (orders ?? []).slice(0, 5)

    return (
        <SectionCard
            title="Encomendas em curso"
            description="As últimas encomendas a aguardar conclusão"
            icon={Truck}
            className={className}
            flush
            actions={
                <Button asChild variant="ghost" size="sm" className="h-8 gap-1 text-xs">
                    <Link href="/orders">
                        Ver todas
                        <ArrowRight className="size-3.5" />
                    </Link>
                </Button>
            }
        >
            {list.length ? (
                <div className="divide-y">
                    {list.map((order, index) => {
                        const status = orderStatusMeta(order.status)
                        const customerName = order.customer?.name || 'Cliente'

                        return (
                            <motion.button
                                key={order.id ?? index}
                                type="button"
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: index * 0.04 }}
                                onClick={() => openViewModal(order)}
                                className="flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                            >
                                <span
                                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                                    style={{ backgroundColor: status.color }}
                                >
                                    {initials(customerName)}
                                </span>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="truncate text-sm font-medium">{customerName}</p>
                                        <span className="shrink-0 text-[11px] text-muted-foreground">
                                            {timeAgo(order.createdAt)}
                                        </span>
                                    </div>

                                    <div className="mt-0.5 flex min-w-0 items-center gap-2 text-[11px] text-muted-foreground">
                                        <MapPin className="size-3 shrink-0" />
                                        <span className="truncate">
                                            {order.deliveryAddress || 'Sem endereço'}
                                        </span>
                                        {order.delivery?.deliveryMan?.name ? (
                                            <>
                                                <span className="text-muted-foreground/40">·</span>
                                                <span className="truncate">
                                                    {order.delivery.deliveryMan.name}
                                                </span>
                                            </>
                                        ) : null}
                                    </div>
                                </div>

                                <div className="flex shrink-0 flex-col items-end gap-1.5">
                                    <span className="text-sm font-semibold tabular-nums">
                                        {formatCurrency(order.total)}
                                    </span>
                                    <span
                                        className={cn(
                                            'rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ring-inset',
                                            orderStatusPill(order.status)
                                        )}
                                    >
                                        {status.label}
                                    </span>
                                </div>
                            </motion.button>
                        )
                    })}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-2 px-5 py-14 text-center">
                    <Inbox className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Nenhuma encomenda em curso
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Todas as encomendas foram concluídas. Novas encomendas aparecem aqui.
                    </p>
                </div>
            )}

            <OrderModal />
        </SectionCard>
    )
}
