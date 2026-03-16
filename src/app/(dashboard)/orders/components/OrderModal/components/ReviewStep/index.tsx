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
            status: 'PENDENTE'
        }
    })

    const onSubmit = form.handleSubmit(async (data: CreateOrderInputStep3) => {
        try {
            if (mode === 'edit' && editingOrder) {
                console.table(createOrderData)
                await updateOrder(editingOrder.id, editingOrder.delivery?.id || '', {
                    items: createOrderData?.items,
                    total: createOrderData?.total,
                    deliveryManId: createOrderData?.deliveryManId,
                    deliveryFee: createOrderData?.deliveryFee,
                    deliveredAt: createOrderData?.deliveredAt,
                    deliveryAddress: createOrderData?.deliveryAddress,
                })
            } else if (mode === 'create') {
                if (currentStore?.id) {
                    await createOrder(currentStore.id, {
                        deliveryAddress: createOrderData?.deliveryAddress,
                        deliveryFee: createOrderData?.deliveryFee || 0,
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

    // Reset ao abrir
    useEffect(() => {
        if (isOpen) {
            if ((mode === 'edit' || mode === 'view') && editingOrder) {
                form.reset({
                    status: editingOrder.status?.toString() as OrderStatus,
                })
            } else {
                form.reset({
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

                        <DeliveryInfo />

                        <ItemsList />

                        {mode === 'create' ? <StatusSelect form={form} mode='create' /> : null}
                    </div>
                </form>
            </Form>


            {mode !== 'view' && <ModalFooter
                key={'step3'}
                loading={isSaving}
                onCancel={() => { }}
                onNext={onSubmit}
                onPrev={() => { setStep(3); setDirection(-1) }}
                textButton={mode === 'edit' ? 'Salvar' : undefined}
            />}
        </motion.div>
    )
}