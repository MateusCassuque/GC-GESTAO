'use client'

import { MapPin, DollarSign, BikeIcon, MapPinned, ClockAlert, ClockFading } from 'lucide-react'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { Separator } from '@/components/ui/separator'
import { formatDate } from '@/lib/utils'

interface DeliveryInfoProps {
    // form: any
}

export const DeliveryInfo: React.FC<DeliveryInfoProps> = () => {
    const { mode, editingOrder } = useOrderModal()
    const { createOrderData } = useCreateOrderModal()
    const deliveryName = editingOrder?.delivery?.deliveryMan?.name ? editingOrder.delivery.deliveryMan.name : createOrderData?.deliveryManName
    const deliveryAddress = editingOrder?.deliveryAddress ? editingOrder.deliveryAddress : createOrderData?.deliveryAddress
    const horarioEntrega = editingOrder?.delivery?.startedAt ? editingOrder.delivery.startedAt : createOrderData?.deliveredAt
    const view = mode === 'view'

    return (
        <div className="border rounded-lg p-4 space-y-4">
            <h4 className="font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Informações de Entrega
            </h4>

            {!deliveryName ? undefined : <>
                <Separator />

                <div className="flex justify-between text-sm">
                    <p className=" flex items-center gap-2">
                        <BikeIcon className="h-4 w-4" />
                        Entragador
                    </p>
                    <span className="font-medium">{deliveryName}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <p className=" flex items-center gap-2">
                        <MapPinned className="h-4 w-4" />
                        Endereço de Entrega
                    </p>
                    <span className="font-medium">{deliveryAddress}</span>

                </div>


                {horarioEntrega
                    ?
                    <div className="flex justify-between text-sm">
                        <p className='flex items-center gap-2'> <ClockAlert className="h-4 w-4" /> Horário da Entrega </p>
                        {formatDate(horarioEntrega, true)}
                    </div>
                    : undefined
                }

                {editingOrder?.delivery?.completedAt
                    ?
                    <div className="flex justify-between text-sm">
                        <p className='flex items-center gap-2'> <ClockFading className="h-4 w-4" /> Entrege Em</p>
                        {formatDate(editingOrder.delivery.completedAt, true)}
                    </div>
                    : undefined
                }
            </>}
        </div>
    )
}