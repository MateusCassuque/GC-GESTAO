'use client'

import { Package } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'

interface ItemsListProps {
    total: number
}

export function ItemsList({ total }: ItemsListProps) {
    const { createOrderData } = useCreateOrderModal()
    const { products, editingOrder, mode } = useOrderModal()
    const order = mode === 'view' ? editingOrder : createOrderData

    return (
        <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <Package className="h-4 w-4" />
                Itens
            </h4>
            <div className="space-y-2">
                {order?.items?.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                        <span>
                            {item.quantity}x {item.name || item.product?.name || products.find(p => p.id === item.productId)?.name}
                        </span>
                        <span>
                            {(item.price * item.quantity).toLocaleString('pt-AO', {
                                currency: 'AOA',
                                style: 'currency'
                            })}
                        </span>
                    </div>
                ))}

                <Separator className="my-2" />

                <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>
                        {((order?.total || 0) - (order?.deliveryFee || 0)).toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}
                    </span>
                </div>

                {order?.deliveryFee ? (
                    <div className="flex justify-between text-sm">
                        <span>Taxa de Entrega</span>
                        <span>
                            {order?.deliveryFee.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}
                        </span>
                    </div>
                ) : undefined}

                <div className="flex justify-between font-medium text-base pt-2">
                    <span>Total</span>
                    <span className="text-primary">
                        {total.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}
                    </span>
                </div>
            </div>
        </div>
    )
}