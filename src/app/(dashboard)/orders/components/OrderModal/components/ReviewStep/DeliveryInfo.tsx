'use client'

import { Bike, Banknote, CheckCircle2, Clock, MapPin, Store } from 'lucide-react'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { formatCurrency, formatDate } from '@/lib/utils'

export function DeliveryInfo() {
    const { editingOrder, deliveryMans } = useOrderModal()
    const { createOrderData } = useCreateOrderModal()

    const local = createOrderData?.local ?? false
    const deliveryName =
        createOrderData?.deliveryManName ||
        deliveryMans.find((man) => man.id === createOrderData?.deliveryManId)?.name ||
        editingOrder?.delivery?.deliveryMan?.name
    const deliveryAddress = createOrderData?.deliveryAddress ?? editingOrder?.deliveryAddress
    const startedAt = createOrderData?.deliveredAt ?? editingOrder?.delivery?.startedAt
    const completedAt = editingOrder?.delivery?.completedAt
    const deliveryFee = createOrderData?.deliveryFee ?? editingOrder?.deliveryFee

    const hasDetails = Boolean(
        local || deliveryName || deliveryAddress || startedAt || completedAt || deliveryFee
    )

    return (
        <div className="rounded-2xl border bg-card/60 p-4 sm:p-5">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                    <MapPin className="size-3.5" />
                </span>
                Entrega
            </h4>

            {local ? (
                <div className="flex items-start gap-2 rounded-xl border border-dashed bg-muted/20 px-3 py-2.5 text-sm text-muted-foreground">
                    <Store className="mt-0.5 size-4 shrink-0" />
                    <p>Compra local — o pedido será entregue no balcão da loja.</p>
                </div>
            ) : !hasDetails ? (
                <p className="text-sm text-muted-foreground">Sem dados de entrega registados.</p>
            ) : (
                <div className="space-y-2.5 text-sm">
                    {deliveryName ? (
                        <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <Bike className="size-4 shrink-0" />
                                Entregador
                            </span>
                            <span className="text-right font-medium">{deliveryName}</span>
                        </div>
                    ) : null}

                    {deliveryAddress ? (
                        <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <MapPin className="size-4 shrink-0" />
                                Endereço
                            </span>
                            <span className="max-w-[60%] text-right font-medium">
                                {deliveryAddress}
                            </span>
                        </div>
                    ) : null}

                    {startedAt ? (
                        <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="size-4 shrink-0" />
                                Data prevista
                            </span>
                            <span className="text-right font-medium">
                                {formatDate(startedAt, true)}
                            </span>
                        </div>
                    ) : null}

                    {completedAt ? (
                        <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <CheckCircle2 className="size-4 shrink-0" />
                                Entregue em
                            </span>
                            <span className="text-right font-medium">
                                {formatDate(completedAt, true)}
                            </span>
                        </div>
                    ) : null}

                    {deliveryFee ? (
                        <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-muted-foreground">
                                <Banknote className="size-4 shrink-0" />
                                Taxa de entrega
                            </span>
                            <span className="text-right font-medium tabular-nums">
                                {formatCurrency(deliveryFee)}
                            </span>
                        </div>
                    ) : null}
                </div>
            )}
        </div>
    )
}
