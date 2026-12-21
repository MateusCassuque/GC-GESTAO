'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { OrderSteps } from './components/OrderSteps'
import { CustomerStep } from './components/CustomerStep'
import { ProductsStep } from './components/ProductsStep'
import { ReviewStep } from './components/ReviewStep'
import { OrderView } from './components/OrderView'
import { useOrderModal, useOrderModalStore } from '@/store/orderModalStore'
import { useStore } from '@/store'
import { motion, AnimatePresence } from 'framer-motion'
import { DeliveryAssignment } from './components/delivery/DeliveryAssignment'
import { PencilLine, ShoppingBag, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'

const stepVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 24 : -24,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction < 0 ? 24 : -24,
        opacity: 0,
    }),
}

interface IOrderModal {
    onClose?: () => void
}

export function OrderModal({ onClose }: IOrderModal) {
    const {
        isOpen,
        mode,
        step,
        editingOrder,
        direction,
        setStep,
        setDirection,
        loadProducts,
        loadCustomers,
        closeModal,
    } = useOrderModal()

    const { currentStore } = useStore()
    const [showNewCustomer, setShowNewCustomer] = useState(false)

    // Carregar clientes e produtos necessários ao formulário
    useEffect(() => {
        if (!isOpen || !currentStore?.id) return

        loadCustomers(currentStore.id)
        if (mode === 'create' || mode === 'edit') {
            loadProducts(currentStore.id)
        }
    }, [isOpen, mode, currentStore?.id, loadCustomers, loadProducts])

    // Reset ao abrir
    useEffect(() => {
        if (!isOpen) return

        const hasInlineCustomer = Boolean(useOrderModalStore.getState().createOrderData?.customer?.name)

        if (mode === 'view' && editingOrder) {
            setStep(4)
            setShowNewCustomer(false)
        } else if (mode === 'delivery') {
            setStep(3)
            setShowNewCustomer(false)
        } else if (mode === 'edit' || mode === 'buy') {
            setStep(2)
            setShowNewCustomer(hasInlineCustomer)
        } else {
            setStep(1)
            setShowNewCustomer(hasInlineCustomer)
        }
        setDirection(1)
    }, [isOpen, mode, editingOrder, setStep, setDirection])

    const headerMeta =
        mode === 'edit'
            ? {
                title: 'Editar pedido',
                description: 'Actualize os produtos, a entrega e os restantes dados do pedido.',
                icon: PencilLine,
            }
            : mode === 'delivery'
                ? {
                    title: 'Atribuir entrega',
                    description: 'Escolha o entregador e confirme os dados de entrega do pedido.',
                    icon: Truck,
                }
                : mode === 'buy'
                    ? {
                        title: 'Finalizar compra',
                        description: 'Confirme o produto, o endereço de entrega e finalize a sua encomenda.',
                        icon: ShoppingBag,
                    }
                    : {
                        title: 'Novo pedido',
                        description: 'Seleccione o cliente, adicione produtos e defina a entrega.',
                        icon: ShoppingBag,
                    }

    const HeaderIcon = headerMeta.icon
    const showSteps = mode !== 'view' && mode !== 'delivery'

    return (
        <Dialog open={isOpen} onOpenChange={() => (onClose ? onClose() : closeModal())}>
            <DialogContent
                className={cn(
                    'max-h-[calc(100dvh-1.5rem)] gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-4xl',
                    mode === 'view' && 'sm:max-w-3xl'
                )}
            >
                {mode === 'view' ? (
                    <div className="sr-only">
                        <DialogTitle>Detalhes do pedido</DialogTitle>
                        <DialogDescription>Informações completas do pedido selecionado.</DialogDescription>
                    </div>
                ) : (
                    <>
                        <DialogHeader className="space-y-0 border-b bg-gradient-to-b from-muted/40 to-transparent px-5 pb-4 pt-5 text-left sm:px-6">
                            <div className="flex items-start gap-3 pr-8">
                                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                    <HeaderIcon className="size-5" />
                                </span>
                                <div className="min-w-0">
                                    <DialogTitle className="text-lg font-semibold leading-tight tracking-tight">
                                        {headerMeta.title}
                                    </DialogTitle>
                                    <DialogDescription className="mt-1 text-sm text-muted-foreground">
                                        {headerMeta.description}
                                    </DialogDescription>
                                </div>
                            </div>
                        </DialogHeader>

                        {showSteps ? (
                            <div className="border-b px-5 py-4 sm:px-6">
                                <OrderSteps currentStep={step} />
                            </div>
                        ) : null}
                    </>
                )}

                <ScrollArea className={cn('max-h-[68dvh]', mode === 'view' && 'not-sm:max-h-[90dvh]')}>
                    <div className="p-4 sm:p-6">
                        <AnimatePresence mode="wait" custom={direction}>
                            <motion.div
                                key={`${mode}-${step}`}
                                custom={direction}
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {step === 0 && mode === 'buy' && (
                                    <CustomerStep
                                        showNewCustomer
                                        onShowNewCustomer={setShowNewCustomer}
                                    />
                                )}

                                {step === 1 && (
                                    <CustomerStep
                                        showNewCustomer={showNewCustomer}
                                        onShowNewCustomer={setShowNewCustomer}
                                    />
                                )}

                                {step === 2 && <ProductsStep />}

                                {step === 3 && <DeliveryAssignment />}

                                {step === 4 && (mode === 'view' ? <OrderView /> : <ReviewStep />)}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
