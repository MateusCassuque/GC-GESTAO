'use client'

import { motion } from 'framer-motion'
import { Truck } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useState } from 'react'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { ModalFooter } from '../ModalFooter'
import { DeliverySearch } from './deliverySearch'
import { NewDeliveryForm } from './NewDeliveryForm'
import z from 'zod'
import { Form } from '@/components/ui/form'

const schema = z.object({
    name: z.string().optional(),
    address: z.string().optional(),
    telefone: z.string().optional(),
    deliveryId: z.string().optional(),
})

type schemaType = z.infer<typeof schema>

export function DeliveryAssignment() {
    const { currentStore } = useStore()
    const [showNewCustomer, setShowNewCustomer] = useState(false)
    const { createOrderData, setOrderData } = useCreateOrderModal()
    const { mode, editingOrder, createOrder, updateOrder, isSaving, closeModal, setStep, setDirection, isOpen } = useOrderModal()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            deliveryId: '',
            name: createOrderData?.customer?.name || '',
            telefone: createOrderData?.customer?.telefone || '',
            address: createOrderData?.customer?.address || ''
        }
    })

    const onSubmit = form.handleSubmit(async (data: schemaType) => {
        console.log(data)
        try {
            if (mode === 'edit' && editingOrder) {
                // await updateOrder(editingOrder.id, data)
            } else {
                if (currentStore?.id) {
                    // await createOrder(currentStore.id, {
                    //     deliveryAddress: data.deliveryAddress,
                    //     deliveryFee: data.deliveryFee || 0,
                    //     status: data.status,
                    //     items: createOrderData?.items || [],
                    //     ...createOrderData

                    // })
                    return
                }
                return toast.error('Usuário não autorizado')
            }
        } catch (error) {
            // Erro já é tratado no store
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
            <div className="flex items-center gap-2 text-lg font-medium">
                <Truck className="h-5 w-5" />
                <h3>Atribuir Entrega</h3>
            </div>

            <Form {...form}> <form onSubmit={onSubmit}>
                {!showNewCustomer ? (
                    <DeliverySearch
                        form={form}
                        onShowNewCustomer={() => setShowNewCustomer(true)}
                    />
                ) : (
                    <NewDeliveryForm
                        form={form}
                        onCancel={() => setShowNewCustomer(false)}
                    />
                )}
            </form> </Form>


            {mode !== 'view' && <ModalFooter
                key={'step3'}
                loading={isSaving}
                onCancel={() => { }}
                onNext={onSubmit}
                onPrev={() => { setStep(2); setDirection(-1) }}
            />}
        </motion.div>
    )
}