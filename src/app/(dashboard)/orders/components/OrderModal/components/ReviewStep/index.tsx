'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ClipboardCheck, Receipt } from 'lucide-react'
import { CustomerInfo } from './CustomerInfo'
import { ItemsList } from './ItemsList'
import { StatusSelect, StatusSelected } from './StatusSelect'
import { DeliveryInfo } from './DeliveryInfo'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreateOrderInputStep3, createOrderSchemaStep3 } from '@/lib/validations/order'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { Form } from '@/components/ui/form'
import { ModalFooter } from '../ModalFooter'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { OrderStatus } from '@prisma/client'

export function ReviewStep() {
    const { currentStore } = useStore()
    const { createOrderData } = useCreateOrderModal()
    const { mode, editingOrder, isSaving, isOpen, createOrder, updateOrder, buy, setStep, setDirection, closeModal } =
        useOrderModal()

    const form = useForm<CreateOrderInputStep3>({
        resolver: zodResolver(createOrderSchemaStep3),
        defaultValues: {
            status: 'PENDENTE',
        },
    })

    const onSubmit = form.handleSubmit(async (data: CreateOrderInputStep3) => {
        try {
            if (mode === 'edit' && editingOrder) {
                await updateOrder(editingOrder.id, editingOrder.delivery?.id || '', {
                    customerId: createOrderData?.customerId,
                    customer: createOrderData?.customer,
                    items: createOrderData?.items,
                    total: createOrderData?.total,
                    deliveryManId: createOrderData?.deliveryManId,
                    deliveryFee: createOrderData?.deliveryFee,
                    deliveredAt: createOrderData?.deliveredAt,
                    deliveryAddress: createOrderData?.deliveryAddress,
                })
                return
            }

            if (mode === 'create') {
                if (!currentStore?.id) {
                    return toast.error('Loja não identificada')
                }

                await createOrder(currentStore.id, {
                    ...createOrderData,
                    deliveryAddress: createOrderData?.deliveryAddress,
                    deliveryFee: createOrderData?.deliveryFee || 0,
                    status: data.status,
                    items: createOrderData?.items || [],
                })
                return
            }

            if (mode === 'buy') {
                if (!createOrderData?.storeId) {
                    return toast.error('Produto indisponível')
                }

                await buy(createOrderData.storeId, {
                    ...createOrderData,
                    deliveryAddress: createOrderData?.deliveryAddress,
                    deliveryFee: createOrderData?.deliveryFee || 0,
                    status: data.status,
                    items: createOrderData?.items || [],
                })
            }
        } catch {
            // Erro já é tratado no store
        }
    })

    // Reset ao abrir
    useEffect(() => {
        if (!isOpen) return

        if ((mode === 'edit' || mode === 'view') && editingOrder) {
            form.reset({
                status: editingOrder.status?.toString() as OrderStatus,
            })
        } else {
            form.reset({
                status: 'PENDENTE',
            })
        }
    }, [isOpen, mode, editingOrder, form])

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
        >
            <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                    <ClipboardCheck className="size-4" />
                </span>
                <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-tight tracking-tight">
                        Revisão do pedido
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        {mode === 'edit'
                            ? 'Confirme os dados atualizados antes de guardar as alterações.'
                            : mode === 'buy'
                                ? 'Confirme a encomenda antes de finalizar a compra.'
                                : 'Confirme os dados do cliente, entrega e itens antes de criar o pedido.'}
                    </p>
                </div>
            </div>

            <Form {...form}>
                <form onSubmit={onSubmit} className="space-y-3">
                    <StatusSelected />

                    <CustomerInfo />

                    <DeliveryInfo />

                    <ItemsList />

                    {mode === 'create' ? <StatusSelect form={form} mode="create" /> : null}
                </form>
            </Form>

            <div className="flex items-start gap-2 rounded-xl border bg-muted/20 px-3 py-2.5 text-xs text-muted-foreground">
                <Receipt className="mt-0.5 size-3.5 shrink-0" />
                <p>Confirme os valores e os dados de entrega. Pode voltar atrás para corrigir qualquer passo.</p>
            </div>

            {mode !== 'view' ? (
                <ModalFooter
                    loading={isSaving}
                    onCancel={closeModal}
                    onNext={() => onSubmit()}
                    onPrev={() => {
                        setStep(3)
                        setDirection(-1)
                    }}
                />
            ) : null}
        </motion.div>
    )
}
