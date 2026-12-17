'use client'

import { Package } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { formatCurrency } from '@/lib/utils'

export function ItemsList() {
    const { createOrderData } = useCreateOrderModal()
    const { products, editingOrder, mode } = useOrderModal()

    const items =
        (mode === 'view'
            ? editingOrder?.items
            : createOrderData?.items?.length
                ? createOrderData.items
                : editingOrder?.items) ?? []

    const computedSubtotal = items.reduce(
        (acc, item) => acc + (Number(item.price) || 0) * (Number(item.quantity) || 0),
        0
    )
    const deliveryFee =
        mode === 'view'
            ? editingOrder?.deliveryFee || 0
            : createOrderData?.deliveryFee ?? editingOrder?.deliveryFee ?? 0

    const subtotal =
        mode === 'view' && editingOrder
            ? editingOrder.total - (editingOrder.deliveryFee || 0)
            : computedSubtotal
    const total =
        mode === 'view' && editingOrder
            ? editingOrder.total
            : computedSubtotal + (Number(deliveryFee) || 0)

    const itemName = (item: (typeof items)[number]) =>
        item.name ||
        item.product?.name ||
        products.find((product) => product.id === item.productId)?.name ||
        'Produto'

    return (
        <div className="rounded-2xl border bg-card/60 p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                        <Package className="size-3.5" />
                    </span>
                    Itens
                </h4>
                <span className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? 'item' : 'itens'}
                </span>
            </div>

            {items.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nenhum item adicionado.</p>
            ) : (
                <div className="space-y-2.5">
                    {items.map((item, index) => (
                        <div
                            key={'id' in item && item.id ? item.id : `${item.productId}-${index}`}
                            className="flex items-start justify-between gap-3 text-sm"
                        >
                            <div className="min-w-0">
                                <p className="truncate font-medium">
                                    <span className="text-muted-foreground">{item.quantity}×</span>{' '}
                                    {itemName(item)}
                                </p>
                                {item.quantity > 1 ? (
                                    <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                                        {formatCurrency(item.price)} / unidade
                                    </p>
                                ) : null}
                            </div>
                            <span className="shrink-0 font-medium tabular-nums">
                                {formatCurrency((Number(item.price) || 0) * (Number(item.quantity) || 0))}
                            </span>
                        </div>
                    ))}

                    <Separator className="my-3" />

                    <div className="space-y-1.5 text-sm">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="tabular-nums">{formatCurrency(subtotal)}</span>
                        </div>

                        {deliveryFee ? (
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-muted-foreground">Taxa de entrega</span>
                                <span className="tabular-nums">{formatCurrency(deliveryFee)}</span>
                            </div>
                        ) : null}

                        <div className="flex items-center justify-between gap-3 border-t pt-2 text-base font-semibold">
                            <span>Total</span>
                            <span className="tabular-nums text-primary">{formatCurrency(total)}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
