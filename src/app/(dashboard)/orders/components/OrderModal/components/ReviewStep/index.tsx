'use client'

import { motion } from 'framer-motion'
import { Receipt } from 'lucide-react'
import { CustomerInfo } from './CustomerInfo'
import { ItemsList } from './ItemsList'
import { StatusSelect, StatusSelected } from './StatusSelect'
import { DeliveryInfo } from './DeliveryInfo'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreateOrderInputStep3, createOrderSchemaStep3 } from '@/lib/validations/order'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { Form } from '@/components/ui/form'
import { useEffect, useState } from 'react'
import { ModalFooter } from '../ModalFooter'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { OrderStatus } from '@prisma/client'

interface ReviewStepProps {
    // total: number
}

export function ReviewStep({ }: ReviewStepProps) {
    const { currentStore } = useStore()
    const { createOrderData, setOrderData } = useCreateOrderModal()
    const { mode, editingOrder, createOrder, updateOrder, isSaving, closeModal, setStep, setDirection, isOpen } = useOrderModal()

    const form = useForm<CreateOrderInputStep3>({
        resolver: zodResolver(createOrderSchemaStep3),
        defaultValues: {
            deliveryAddress: '',
            deliveryFee: 0,
            status: 'PENDENTE'
        }
    })

    const onSubmit = form.handleSubmit(async (data: CreateOrderInputStep3) => {
        try {
            if (mode === 'edit' && editingOrder) {
                // await updateOrder(editingOrder.id, data)
            } else {
                if (currentStore?.id) {
                    await createOrder(currentStore.id, {
                        deliveryAddress: data.deliveryAddress,
                        deliveryFee: data.deliveryFee || 0,
                        status: data.status,
                        items: createOrderData?.items || [],
                        ...createOrderData

                    })
                    return
                }
                return toast.error('Usuário não autorizado')
            }
        } catch (error) {
            // Erro já é tratado no store
        }
    })

    const fee = form.watch('deliveryFee')
    const total = (createOrderData?.subtotal || 0) + fee

    // Reset ao abrir
    useEffect(() => {
        if (isOpen) {
            if ((mode === 'edit' || mode === 'view') && editingOrder) {
                form.reset({
                    deliveryAddress: editingOrder.deliveryAddress || '',
                    deliveryFee: editingOrder.deliveryFee || 0,
                    status: editingOrder.status?.toString() as OrderStatus,
                })
            } else {
                form.reset({
                    deliveryAddress: '',
                    deliveryFee: 0,
                    status: 'PENDENTE'
                })
            }
        }
    }, [isOpen, mode, editingOrder, form])
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            <div className="flex items-center gap-2 text-lg font-medium">
                <Receipt className="h-5 w-5" />
                <h3>Revisar Pedido</h3>
            </div>

            <Form {...form}>
                <form onSubmit={onSubmit}>
                    <div className="space-y-4">
                        <StatusSelected />

                        <CustomerInfo />

                        <DeliveryInfo form={form} />

                        <ItemsList
                            total={mode === 'view' ? editingOrder?.total || 0 : total}
                        />

                        <StatusSelect form={form} mode='create' />
                    </div>
                </form>
            </Form>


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