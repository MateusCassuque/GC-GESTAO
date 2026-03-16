'use client'

import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { User } from 'lucide-react'

export function CustomerInfo() {
    const { customers, mode, editingOrder } = useOrderModal()
    const { createOrderData } = useCreateOrderModal()
    const newCustomer = ((mode === 'view' ) && editingOrder) ? editingOrder.customer : createOrderData?.customer
    const customerId = ((mode === 'view' || mode === 'edit') && editingOrder) ? editingOrder.customer?.id : createOrderData?.customerId


    return (
        <div className="border rounded-lg p-4">
            <h4 className="font-medium mb-3 flex items-center gap-2">
                <User className="h-4 w-4" />
                Cliente
            </h4>
            {(newCustomer?.telefone) ? (
                <div className="space-y-1 text-sm">
                    <p><span className="text-muted-foreground">Nome:</span> {newCustomer.name}</p>
                    <p><span className="text-muted-foreground">Telefone:</span> {newCustomer.telefone}</p>
                    <p><span className="text-muted-foreground">Endereço:</span> {newCustomer.address}</p>
                </div>
            ) : (
                <p className="text-sm">
                    {customers.find(c => c.id === customerId)?.name}
                </p>
            )}
        </div>
    )
}