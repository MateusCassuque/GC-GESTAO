'use client'

import z from 'zod'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useOrderStore, useStore } from '@/store'
import { ModalFooter } from '../ModalFooter'
import { DeliverySearch } from './deliverySearch'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { TruckIcon } from '@heroicons/react/20/solid'
import { DollarSign, MapPin } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'

const schema = z.object({
    startedAt: z.string().optional(),
    deliveryManId: z.string().optional(),
    deliveryAddress: z.string().optional(),
    deliveryFee: z.number().optional(),
    local: z.boolean().optional()
})

type schemaType = z.infer<typeof schema>

export function DeliveryAssignment() {
    const { currentStore } = useStore()
    const { mode, setStep, setDirection, closeModal, editingOrder, deliveryMans } = useOrderModal()
    const { createOrderData, setOrderData } = useCreateOrderModal()
    const { isSaving, assignDelivery, fetchOrderById } = useOrderStore()
    const delivery = mode === 'delivery'

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            startedAt: createOrderData?.deliveredAt?.toLocaleString() || '',
            deliveryManId: createOrderData?.deliveryManId || editingOrder?.delivery?.deliveryMan?.id || '',
            deliveryAddress: createOrderData?.deliveryAddress || editingOrder?.deliveryAddress || '',
            deliveryFee: createOrderData?.deliveryFee || editingOrder?.deliveryFee || 0,
            local: createOrderData?.local || false
        }
    })

    const onSubmit = form.handleSubmit(async (data: schemaType) => {
        if (delivery) {
            if (editingOrder && currentStore?.id) {
                const res = await assignDelivery(editingOrder.id, data?.deliveryManId || '', currentStore.id, data.startedAt)
                if (res) {
                    fetchOrderById(editingOrder.id)
                    closeModal()
                }
            }
        } else {
            setOrderData({
                deliveredAt: data.startedAt,
                deliveryManId: data.deliveryManId,
                deliveryAddress: data.deliveryAddress,
                deliveryFee: data.deliveryFee,
                deliveryManName: deliveryMans.find(e => e.id === data.deliveryManId)?.name,
                local: data.local
            })

            setStep(4)
            setDirection(1)
        }
    })

    const local = form.watch('local')

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            {delivery ? <div className="flex items-center gap-2 text-lg font-medium border-b p-2 mb-15">
                <TruckIcon className="h-5 w-5" />
                <h3>Atribuir Entrega</h3>
            </div> : undefined}

            <div className="border rounded-lg p-4 space-y-4">
                <h4 className="font-medium flex items-center gap-2 border-b">
                    <MapPin className="h-4 w-4" />
                    {delivery ? 'Endereço de Entrega' : 'Informações de Entrega'}
                </h4>

                <Form {...form}> <form onSubmit={onSubmit}>
                    {!local ? <div className={`${mode != 'buy' ? 'grid sm:grid-cols-2' : ''} gap-6`}>
                        {mode != 'buy' ?
                            <>
                                <DeliverySearch
                                    form={form}
                                />

                                <FormField
                                    name='startedAt'
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <Label>Data e Hora da Entrega</Label>
                                            <Input
                                                {...field}
                                                type='datetime-local'
                                                // icon={CalendarDays}
                                                // not_edit
                                                className={`text-black dark:text-white ${false ? 'border-none' : ''}`}
                                                readOnly={false}
                                                autoComplete='name'
                                                placeholder="Nome"
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                            : null}

                        <FormField
                            name="deliveryAddress"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    {delivery ? undefined : <FormLabel>Endereço de Entrega</FormLabel>}
                                    <FormControl>
                                        {delivery ? <p className='text-sm mx-4'>{field.value}</p> :
                                            <Textarea
                                                readOnly={delivery}
                                                placeholder="Rua, número, bairro, complemento..."
                                                className={`resize-none`}
                                                {...field}
                                            />}
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {mode != 'buy' ? <FormField
                            name="deliveryFee"
                            control={form.control}
                            render={({ field }) => (
                                <>
                                    {delivery ? undefined :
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
                        /> : null

                        }
                    </div> : undefined}

                    {mode === 'create' ? <FormField
                        name="local"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='mx-4 mt-6'>
                                <FormControl>
                                    <div className="flex gap-2 items-center">
                                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                        <FormLabel className='text-sm text-muted-foreground'>Compra Local</FormLabel>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    /> : null}
                </form> </Form>

            </div>

            <ModalFooter
                key={'step4'}
                textButton='Atribuir'
                loading={isSaving}
                onCancel={() => { }}
                notBack={mode === 'delivery' ? true : false}
                notSave={mode === 'delivery' ? false : true}
                onNext={onSubmit}
                onPrev={() => { setStep(2); setDirection(-1) }}
            />
        </motion.div>
    )
}