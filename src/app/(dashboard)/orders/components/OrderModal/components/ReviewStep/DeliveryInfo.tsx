'use client'

import { MapPin, DollarSign, BikeIcon } from 'lucide-react'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useOrderModal } from '@/store/orderModalStore'
import { Separator } from '@/components/ui/separator'

interface DeliveryInfoProps {
    form: any
}

export const DeliveryInfo: React.FC<DeliveryInfoProps> = ({ form }) => {
    const { mode, editingOrder } = useOrderModal()
    const view = mode === 'view'

    return (
        <div className="border rounded-lg p-4 space-y-4">
            <h4 className="font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {view ? 'Endereço de Entrega' : 'Informações de Entrega'}
            </h4>

            <FormField
                control={form.control}
                name="deliveryAddress"
                render={({ field }) => (
                    <FormItem>
                        {view ? undefined : <FormLabel>Endereço de Entrega</FormLabel>}
                        <FormControl>
                            {view ? <p className='text-sm mx-4'>{field.value}</p> :
                                <Textarea
                                    readOnly={view}
                                    placeholder="Rua, número, bairro, complemento..."
                                    className={`resize-none`}
                                    {...field}
                                />}
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            {!editingOrder?.delivery?.deliveryMan?.name ? undefined : <>
                <Separator />
                <h4 className="font-medium flex items-center gap-2">
                    <BikeIcon className="h-4 w-4" />
                    Entragador Atribuido
                </h4>

                {editingOrder.delivery.deliveryMan.name}
            </>}


            <FormField
                control={form.control}
                name="deliveryFee"
                render={({ field }) => (
                    <>
                        {view ? undefined :
                            <FormItem>
                                <FormLabel>Taxa de Entrega</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            className="pl-9"
                                            placeholder="0,00"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                        />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        }
                    </>
                )}
            />
        </div>
    )
}