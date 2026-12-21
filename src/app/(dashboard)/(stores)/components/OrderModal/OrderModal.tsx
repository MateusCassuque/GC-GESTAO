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
            <DialogContent className="gap-0 overflow-hidden rounded-2xl bg-card p-0 sm:max-w-3xl">
                <DialogHeader className="px-4 pb-0 pr-12 pt-5 sm:px-6 sm:pb-0 sm:pr-12 sm:pt-6">
                    <DialogTitle className="pr-0 text-xl sm:text-2xl">
                        {isUpdate ? 'Actualizar Plano' : 'Registar Plano'}
                    </DialogTitle>
                    <DialogDescription>
                        {isUpdate
                            ? `Escolha o novo plano de assinatura${storeName ? ` para ${storeName}` : ''}`
                            : 'Escolha o plano ideal para começar a usar o sistema'}
                    </DialogDescription>
                </DialogHeader>

                <div className="overflow-x-auto px-4 pt-4 sm:px-6">
                    <OrderSteps currentStep={step} />
                </div>

                <Separator className="mt-4" />

                <ScrollArea className="max-h-[60dvh]">
                    <div className="p-4 sm:p-5">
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
