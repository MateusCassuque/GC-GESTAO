'use client'

import { Package } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { formatCurrency } from '@/lib/utils'


export function ItemsList() {
    const { createOrderData } = useCreateOrderModal()
    const { products, editingOrder, mode } = useOrderModal()
    const order = mode === 'view' ? editingOrder : createOrderData
    const total = createOrderData?.total ? createOrderData.total + (createOrderData?.deliveryFee || 0) : (editingOrder?.total || 0)
    const subTotal = createOrderData?.total ? total - (createOrderData?.deliveryFee || 0) : (editingOrder?.total || 0) - (editingOrder?.deliveryFee || 0)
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
                            {formatCurrency(item.price)}
                        </span>
                    </div>
                ))}

                <Separator className="my-2" />

                <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>
                        {formatCurrency(subTotal)}
                    </span>
                </div>

                {order?.deliveryFee ? (
                    <div className="flex justify-between text-sm">
                        <span>Taxa de Entrega</span>
                        <span>
                            {formatCurrency(order.deliveryFee)}
                        </span>
                    </div>
                ) : undefined}

                <div className="flex justify-between font-medium text-base pt-2">
                    <span>Total</span>
                    <span className="text-primary">
                        {formatCurrency(total)}
                    </span>
                </div>
            </div>
        </div>
    )
}