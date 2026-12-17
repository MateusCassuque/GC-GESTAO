'use client'

import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { MapPin, Phone, UserRound } from 'lucide-react'

export function CustomerInfo() {
    const { customers, mode, editingOrder } = useOrderModal()
    const { createOrderData } = useCreateOrderModal()

    const inlineCustomer = createOrderData?.customer?.name ? createOrderData.customer : undefined
    const selectedCustomer = customers.find((customer) => customer.id === createOrderData?.customerId)
    const orderCustomer =
        mode === 'view' || mode === 'edit' ? editingOrder?.customer : undefined

    const name = inlineCustomer?.name || selectedCustomer?.name || orderCustomer?.name
    const phone =
        inlineCustomer?.telefone ||
        selectedCustomer?.user?.telefone ||
        orderCustomer?.user?.telefone ||
        orderCustomer?.telefone
    const address =
        inlineCustomer?.address ||
        selectedCustomer?.user?.address ||
        orderCustomer?.user?.address ||
        orderCustomer?.address

    return (
        <div className="rounded-2xl border bg-card/60 p-4 sm:p-5">
            <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                    <UserRound className="size-3.5" />
                </span>
                Cliente
            </h4>

            {!name ? (
                <p className="text-sm text-muted-foreground">Nenhum cliente selecionado.</p>
            ) : (
                <div className="space-y-2 text-sm">
                    <p className="font-medium">{name}</p>
                    <div className="space-y-1.5 text-muted-foreground">
                        <p className="flex items-center gap-2">
                            <Phone className="size-3.5 shrink-0" />
                            <span>{phone || 'Sem telefone registado'}</span>
                        </p>
                        <p className="flex items-start gap-2">
                            <MapPin className="mt-0.5 size-3.5 shrink-0" />
                            <span>{address || 'Sem endereço registado'}</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}
