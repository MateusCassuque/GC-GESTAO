'use client'

import { useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { OrderSteps } from './components/OrderSteps'
import { PlanStep } from './components/PlanStep'
import { ReviewStep } from './components/ReviewStep'
import { useStore } from '@/store'
import { motion, AnimatePresence } from 'framer-motion'
import { usePlanModal } from '@/store/plan'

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

export function PlanModal({ onClose }: IOrderModal) {
    const {
        isOpen,
        mode,
        step,
        direction,
        setStep,
        setDirection,
        closeModal
    } = usePlanModal()

    const { currentStore, currentStoreSlug } = useStore()
    const storeName = currentStore?.name || currentStoreSlug?.name
    const isUpdate = mode === 'edit'

    // Reset ao abrir
    useEffect(() => {
        if (!isOpen) return
        setStep(1)
        setDirection(1)
    }, [isOpen, setStep, setDirection])

    return (
        <Dialog open={isOpen} onOpenChange={() => onClose ? onClose() : closeModal()}>
            <DialogContent className="sm:max-w-3xl rounded-2xl p-0 gap-0 overflow-hidden bg-card">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-2xl">
                        {isUpdate ? 'Actualizar Plano' : 'Registar Plano'}
                    </DialogTitle>
                    <DialogDescription>
                        {isUpdate
                            ? `Escolha o novo plano de assinatura${storeName ? ` para ${storeName}` : ''}`
                            : 'Escolha o plano ideal para começar a usar o sistema'}
                    </DialogDescription>
                </DialogHeader>

                <div className="px-6 pt-4">
                    <OrderSteps currentStep={step} />
                </div>

                <Separator className="mt-4" />

                <ScrollArea className="max-h-[60vh]">
                    <div className="p-4">
                        <AnimatePresence mode="wait" custom={direction}>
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
                                    <PlanStep />
                                )}

                                {step === 2 && (
                                    <ReviewStep />
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
