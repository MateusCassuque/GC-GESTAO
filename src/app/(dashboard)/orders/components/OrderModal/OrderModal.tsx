'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { OrderSteps } from './components/OrderSteps'
import { CustomerStep } from './components/CustomerStep'
import { ProductsStep } from './components/ProductsStep'
import { ReviewStep } from './components/ReviewStep'
import { useOrderModal } from '@/store/orderModalStore'
import { useStore } from '@/store'
import { motion, AnimatePresence } from 'framer-motion'
import { DeliveryAssignment } from './components/delivery/DeliveryAssignment'

const stepVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 300 : -300,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction < 0 ? 300 : -300,
        opacity: 0,
    }),
}

interface IOrderModal {
    onClose?: () => void
}

export function OrderModal({ onClose }: IOrderModal) {
    // Usando o novo store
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
        closeModal
    } = useOrderModal()

    const { currentStore } = useStore()
    const [showNewCustomer, setShowNewCustomer] = useState(false)

    // Carregar customers e products
    useEffect(() => {
        if (isOpen && currentStore?.id) {
            // loadProducts(currentStore.id)
            loadCustomers(currentStore.id)
        }
    }, [isOpen, currentStore?.id])

    // Reset ao abrir
    useEffect(() => {
        if (isOpen) {
            if (mode === 'view' && editingOrder) {
                setStep(4)

            } else if (mode === 'delivery') {
                setStep(3)
            } else if (mode === 'edit' || mode === 'buy') {
                setStep(2)
            } else { setStep(1); setShowNewCustomer(false) }

            setDirection(1)
        }
    }, [isOpen, mode, editingOrder])

    return (
        <Dialog open={isOpen} onOpenChange={() => onClose ? onClose() : closeModal()}>
            <DialogContent className={`sm:max-w-3xl p-0 gap-0 overflow-hidden ${mode === 'view' ? 'not-sm:max-h-[90vh] m-0' : ''}`}>
                {(mode != 'view' && mode != 'delivery') && <>
                    <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="text-2xl">
                            {mode === 'edit' ? 'Editar Pedido' : 'Novo Pedido'}
                        </DialogTitle>
                        <DialogDescription>
                            Preencha as informações abaixo para {mode === 'edit' ? 'atualizar o' : 'criar um novo'} pedido
                        </DialogDescription>
                    </DialogHeader>

                    <div className="px-6 pt-4">
                        <OrderSteps currentStep={step} />
                    </div>

                    <Separator className="mt-4" />
                </>}

                <ScrollArea className={`${mode === 'view' ? 'not-sm:max-h-[90vh] m-0' : 'max-h-[60vh]'}`}>
                    <div className="p-4">
                        <AnimatePresence mode="wait" custom={direction}>
                            {mode === 'buy'
                                ?
                                <motion.div
                                    key={step}
                                    custom={direction}
                                    variants={stepVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                >
                                    {step === 0 && (
                                        <CustomerStep
                                            showNewCustomer={true}
                                            onShowNewCustomer={setShowNewCustomer}
                                        />
                                    )}

                                    {step === 2 && (
                                        <ProductsStep />
                                    )}

                                    {step === 4 && (
                                        <ReviewStep />
                                    )}

                                    {step === 3 && (
                                        <DeliveryAssignment />
                                    )}
                                </motion.div>
                                :
                                <motion.div
                                    key={step}
                                    custom={direction}
                                    variants={stepVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                >
                                    {step === 1 && (
                                        <CustomerStep
                                            showNewCustomer={showNewCustomer}
                                            onShowNewCustomer={setShowNewCustomer}
                                        />
                                    )}

                                    {step === 2 && (
                                        <ProductsStep />
                                    )}

                                    {step === 4 && (
                                        <ReviewStep />
                                    )}

                                    {step === 3 && (
                                        <DeliveryAssignment />
                                    )}
                                </motion.div>
                            }
                        </AnimatePresence>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}