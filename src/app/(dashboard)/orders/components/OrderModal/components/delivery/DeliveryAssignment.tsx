'use client'

import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useState } from 'react'
import { useOrderStore, useStore } from '@/store'
import { toast } from 'sonner'
import { ModalFooter } from '../ModalFooter'
import { DeliverySearch } from './deliverySearch'
import z from 'zod'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { TruckIcon } from '@heroicons/react/20/solid'

const schema = z.object({
    startedAt: z.string().optional(),
    deliveryManId: z.string(),
})

type schemaType = z.infer<typeof schema>

export function DeliveryAssignment() {
    const { currentStore } = useStore()
    const { mode, closeModal, editingOrder } = useOrderModal()
    const { isSaving, assignDelivery } = useOrderStore()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            deliveryManId: '',
            startedAt: '',
        }
    })

    const onSubmit = form.handleSubmit(async (data: schemaType) => {
        if (editingOrder && currentStore?.id) {
            const res = await assignDelivery(editingOrder.id, data.deliveryManId, currentStore.id, data.startedAt)
            if (res) closeModal()
        }
    })

    // const fee = form.watch('deliveryFee')
    // const total = (createOrderData?.subtotal || 0) + fee

    // Reset ao abrir
    // useEffect(() => {
    //     if (isOpen) {
    //         if ((mode === 'edit' || mode === 'view') && editingOrder) {
    //             form.reset({
    //                 deliveryAddress: editingOrder.deliveryAddress || '',
    //                 deliveryFee: editingOrder.deliveryFee || 0,
    //                 status: editingOrder.status.toString() as OrderStatus,
    //             })
    //         } else {
    //             form.reset({
    //                 deliveryAddress: '',
    //                 deliveryFee: 0,
    //                 status: 'PENDENTE'
    //             })
    //         }
    //     }
    // }, [isOpen, mode, editingOrder, form])

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            <div className="flex items-center gap-2 text-lg font-medium border-b p-2 mb-15">
                <TruckIcon className="h-5 w-5" />
                <h3>Atribuir Entrega</h3>
            </div>

            <Form {...form}> <form onSubmit={onSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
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
                </div>
            </form> </Form>


            {mode !== 'view' && <ModalFooter
                key={'step4'}
                textButton='Atribuir'
                loading={isSaving}
                onCancel={() => { }}
                onNext={onSubmit}
                onPrev={closeModal}
            />}
        </motion.div>
    )
}