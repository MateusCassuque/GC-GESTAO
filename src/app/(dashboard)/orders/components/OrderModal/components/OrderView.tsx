'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { OrderStatus } from '@prisma/client'
import {
    Bike,
    Check,
    ChevronDown,
    ChevronUp,
    Clock,
    Copy,
    ExternalLink,
    MapPin,
    Phone,
    Receipt,
    User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useOrderModal } from '@/store/orderModalStore'
import { copyObjectPretty, formatCurrency, formatDate, cn } from '@/lib/utils'

const STATUS_META: Record<
    OrderStatus,
    { label: string; dot: string; soft: string }
> = {
    PENDENTE: {
        label: 'Pendente',
        dot: 'bg-amber-500',
        soft: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
    },
    CONFIRMADA: {
        label: 'Confirmada',
        dot: 'bg-sky-500',
        soft: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400',
    },
    EM_PREPARACAO: {
        label: 'Em preparação',
        dot: 'bg-violet-500',
        soft: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-400',
    },
    PRONTA: {
        label: 'Pronta',
        dot: 'bg-emerald-500',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
    },
    EM_ENTREGA: {
        label: 'Em rota',
        dot: 'bg-orange-500',
        soft: 'bg-orange-500/10 text-orange-700 ring-orange-500/20 dark:text-orange-400',
    },
    ENTREGUE: {
        label: 'Entregue',
        dot: 'bg-primary',
        soft: 'bg-primary/10 text-primary ring-primary/20',
    },
    CANCELADA: {
        label: 'Cancelada',
        dot: 'bg-red-500',
        soft: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
    },
}

export function OrderView() {
    const { editingOrder: order, closeModal } = useOrderModal()
    const [showSummary, setShowSummary] = useState(true)
    const [copied, setCopied] = useState(false)

    if (!order) return null

    const meta = STATUS_META[order.status]
    const items = order.items ?? []
    const subtotal = order.total - (order.deliveryFee || 0)
    const units = items.reduce((acc, item) => acc + item.quantity, 0)
    const phone = order.customer?.user?.telefone || order.customer?.telefone
    const address = order.customer?.user?.address || order.customer?.address
    const deliveryMan = order.delivery?.deliveryMan?.name

    const handleCopy = async () => {
        setCopied(true)
        await copyObjectPretty({
            Cliente: order.customer?.name,
            telefone: phone,
            Produtos: items.map(
                (item) => `${item.quantity} - ${item.product?.name}`
            ),
            Local: order.deliveryAddress,
            Horário: formatDate(order.delivery?.startedAt || order.createdAt),
            Total: formatCurrency(order.total),
        })
        window.setTimeout(() => setCopied(false), 1800)
    }

    return (
        <div className="space-y-4">
            {/* Cabeçalho */}
            <div className="flex flex-wrap items-start justify-between gap-3 pr-9">
                <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Pedido
                    </p>
                    <h2 className="text-xl font-semibold tracking-tight">
                        #{order.id.slice(-8)}
                    </h2>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="size-3.5" />
                        {formatDate(order.createdAt)}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <span
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
                            meta.soft
                        )}
                    >
                        <span className={cn('size-1.5 rounded-full', meta.dot)} />
                        {meta.label}
                    </span>

                    <Button
                        variant="secondary"
                        size="icon"
                        className="size-8"
                        onClick={handleCopy}
                        aria-label="Copiar resumo do pedido"
                    >
                        {copied ? (
                            <Check className="size-4" />
                        ) : (
                            <Copy className="size-4" />
                        )}
                    </Button>

                    <Button
                        variant="secondary"
                        size="icon"
                        className="size-8"
                        asChild
                    >
                        <Link
                            href={`/orders/${order.id}`}
                            onClick={() => closeModal()}
                            aria-label="Abrir página do pedido"
                        >
                            <ExternalLink className="size-4" />
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Cliente e entrega */}
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border bg-card p-4">
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-medium">
                        <User className="size-4" />
                        Cliente
                    </h4>
                    <div className="space-y-1 text-sm">
                        <p className="font-medium">
                            {order.customer?.name || 'Cliente não informado'}
                        </p>
                        {phone ? (
                            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Phone className="size-3.5 shrink-0" />
                                {phone}
                            </p>
                        ) : null}
                        {address ? (
                            <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                                <MapPin className="mt-0.5 size-3.5 shrink-0" />
                                <span>{address}</span>
                            </p>
                        ) : null}
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-4">
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-medium">
                        <Bike className="size-4" />
                        Entrega
                    </h4>
                    <div className="space-y-1.5 text-sm">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-xs text-muted-foreground">
                                Entregador
                            </span>
                            <span className="text-sm font-medium">
                                {deliveryMan || 'Não atribuído'}
                            </span>
                        </div>
                        {order.deliveryAddress ? (
                            <div className="flex items-start justify-between gap-2">
                                <span className="text-xs text-muted-foreground">
                                    Endereço
                                </span>
                                <span className="max-w-[60%] text-right text-sm font-medium">
                                    {order.deliveryAddress}
                                </span>
                            </div>
                        ) : null}
                        {order.delivery?.startedAt ? (
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-muted-foreground">
                                    Início
                                </span>
                                <span className="text-sm font-medium">
                                    {formatDate(order.delivery.startedAt)}
                                </span>
                            </div>
                        ) : null}
                        {order.delivery?.completedAt ? (
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-muted-foreground">
                                    Concluído
                                </span>
                                <span className="text-sm font-medium">
                                    {formatDate(order.delivery.completedAt)}
                                </span>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>

            {/* Resumo colapsável */}
            <div className="overflow-hidden rounded-xl border bg-card">
                <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
                    <h4 className="flex items-center gap-2 text-sm font-medium">
                        <Receipt className="size-4" />
                        Resumo do pedido
                    </h4>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowSummary((value) => !value)}
                        aria-expanded={showSummary}
                        aria-controls="modal-order-summary"
                    >
                        {showSummary ? (
                            <ChevronUp className="size-4" />
                        ) : (
                            <ChevronDown className="size-4" />
                        )}
                        {showSummary ? 'Ocultar resumo' : 'Mostrar resumo'}
                    </Button>
                </div>

                <AnimatePresence initial={false} mode="wait">
                    {showSummary ? (
                        <motion.div
                            id="modal-order-summary"
                            key="summary"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: 'easeInOut' }}
                            className="overflow-hidden"
                        >
                            <div className="space-y-3 p-4">
                                {items.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        Sem itens registados.
                                    </p>
                                ) : (
                                    <ul className="space-y-2">
                                        {items.map((item) => (
                                            <li
                                                key={item.id}
                                                className="flex items-center justify-between gap-3 text-sm"
                                            >
                                                <span className="min-w-0 truncate">
                                                    <span className="text-muted-foreground">
                                                        {item.quantity}×
                                                    </span>{' '}
                                                    {item.product?.name || item.name}
                                                </span>
                                                <span className="shrink-0 font-medium tabular-nums">
                                                    {formatCurrency(
                                                        item.price * item.quantity
                                                    )}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <Separator />

                                <div className="space-y-1.5 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">
                                            Subtotal
                                        </span>
                                        <span className="tabular-nums">
                                            {formatCurrency(subtotal)}
                                        </span>
                                    </div>
                                    {order.deliveryFee ? (
                                        <div className="flex items-center justify-between">
                                            <span className="text-muted-foreground">
                                                Taxa de entrega
                                            </span>
                                            <span className="tabular-nums">
                                                {formatCurrency(order.deliveryFee)}
                                            </span>
                                        </div>
                                    ) : null}
                                    <div className="flex items-center justify-between border-t pt-2 text-base font-semibold">
                                        <span>Total</span>
                                        <span className="tabular-nums text-primary">
                                            {formatCurrency(order.total)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.p
                            key="hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="px-4 py-3 text-xs text-muted-foreground"
                        >
                            Resumo ocultado.
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            {items.length > 0 ? (
                <p className="text-center text-[11px] text-muted-foreground">
                    {units} {units === 1 ? 'unidade' : 'unidades'} ·{' '}
                    {items.length} {items.length === 1 ? 'item' : 'itens'}
                </p>
            ) : null}
        </div>
    )
}
