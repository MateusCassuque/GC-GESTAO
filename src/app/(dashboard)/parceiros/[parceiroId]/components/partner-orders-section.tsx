'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
    Inbox,
    Receipt,
    Search,
    X,
    type LucideIcon,
} from 'lucide-react'
import type { OrderStatus } from '@prisma/client'
import { SectionCard } from '@/components/layout/SectionCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { useOrderModal } from '@/store/orderModalStore'
import type { IOrder, OrderWithRelations } from '@/types'
import { ORDER_STATUS_OPTIONS, orderStatusMeta } from './partner-meta'
import { PartnerOrderCard } from './partner-order-card'

interface PartnerOrdersSectionProps {
    orders: IOrder[]
    title: string
    description?: string
    emptyTitle?: string
    emptyDescription?: string
    searchPlaceholder?: string
    icon?: LucideIcon
    className?: string
}

function toViewOrder(order: IOrder): OrderWithRelations {
    return {
        ...order,
        customer: {
            id: order.customer?.id ?? order.customerId ?? '',
            name: order.customer?.name ?? 'Cliente',
            telefone: order.customer?.user?.telefone ?? null,
            address: order.customer?.user?.address ?? null,
            user: order.customer?.user
                ? {
                      telefone: order.customer.user.telefone,
                      address: order.customer.user.address,
                  }
                : undefined,
        },
        reviews: order.reviews ?? [],
        items: (order.items ?? []).map((item) => ({
            ...item,
            product: item.product
                ? { id: item.product.id, name: item.product.name }
                : undefined,
        })),
        delivery: order.delivery ?? null,
    } as unknown as OrderWithRelations
}

/** Lista de encomendas com pesquisa, filtro por estado e abertura do modal. */
export function PartnerOrdersSection({
    orders,
    title,
    description,
    emptyTitle = 'Sem encomendas',
    emptyDescription = 'Ainda não existem encomendas registadas.',
    searchPlaceholder = 'Pesquisar por cliente, produto ou ID...',
    icon: Icon = Receipt,
    className,
}: PartnerOrdersSectionProps) {
    const { openViewModal } = useOrderModal()
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState<OrderStatus | 'all'>('all')

    const safeOrders = useMemo(() => orders ?? [], [orders])

    const filtered = useMemo(() => {
        const term = search.trim().toLowerCase()

        return safeOrders.filter((order) => {
            if (status !== 'all' && order.status !== status) return false
            if (!term) return true

            const customer = order.customer?.name?.toLowerCase() ?? ''
            const address = order.deliveryAddress?.toLowerCase() ?? ''
            const products = (order.items ?? [])
                .map((item) => item.product?.name?.toLowerCase() ?? '')
                .join(' ')
            const id = order.id.toLowerCase()
            const statusLabel = orderStatusMeta(order.status).label.toLowerCase()

            return (
                customer.includes(term) ||
                address.includes(term) ||
                products.includes(term) ||
                id.includes(term) ||
                statusLabel.includes(term)
            )
        })
    }, [safeOrders, search, status])

    const hasFilters = search.trim().length > 0 || status !== 'all'

    return (
        <SectionCard
            title={title}
            description={description}
            icon={Icon}
            className={className}
            bodyClassName="space-y-4"
            actions={
                <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
                    {filtered.length} de {safeOrders.length}
                </span>
            }
        >
            {safeOrders.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-12 text-center">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                        <Inbox className="size-5" />
                    </span>
                    <p className="text-sm font-medium">{emptyTitle}</p>
                    <p className="max-w-sm text-xs text-muted-foreground">
                        {emptyDescription}
                    </p>
                </div>
            ) : (
                <>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <div className="flex h-10 flex-1 items-center gap-2 rounded-xl border bg-background px-3 shadow-xs transition-colors focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10">
                            <Search className="size-4 shrink-0 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder={searchPlaceholder}
                                aria-label="Pesquisar encomendas"
                                className="h-full border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                            />
                            {search ? (
                                <button
                                    type="button"
                                    onClick={() => setSearch('')}
                                    aria-label="Limpar pesquisa"
                                    className="flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                >
                                    <X className="size-3.5" />
                                </button>
                            ) : null}
                        </div>

                        <Select
                            value={status}
                            onValueChange={(value) =>
                                setStatus(value as OrderStatus | 'all')
                            }
                        >
                            <SelectTrigger
                                className="h-10 w-full rounded-xl sm:w-52"
                                aria-label="Filtrar por estado"
                            >
                                <SelectValue placeholder="Estado" />
                            </SelectTrigger>
                            <SelectContent>
                                {ORDER_STATUS_OPTIONS.map((option) => (
                                    <SelectItem
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <AnimatePresence mode="popLayout" initial={false}>
                        {filtered.length > 0 ? (
                            <motion.div
                                key="orders-grid"
                                layout
                                className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
                            >
                                {filtered.map((order, index) => (
                                    <PartnerOrderCard
                                        key={order.id}
                                        order={order}
                                        index={index}
                                        onView={() =>
                                            openViewModal(toViewOrder(order))
                                        }
                                    />
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="orders-empty-filter"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-10 text-center"
                            >
                                <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                                    <Search className="size-4" />
                                </span>
                                <p className="text-sm font-medium">
                                    Nenhuma encomenda corresponde aos filtros
                                </p>
                                {hasFilters ? (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => {
                                            setSearch('')
                                            setStatus('all')
                                        }}
                                    >
                                        Limpar filtros
                                    </Button>
                                ) : null}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </SectionCard>
    )
}
