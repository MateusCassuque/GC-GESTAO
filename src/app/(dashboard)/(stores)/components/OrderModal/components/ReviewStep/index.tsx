'use client'

import { motion } from 'framer-motion'
import { Receipt } from 'lucide-react'
import { Form } from '@/components/ui/form'
import { useEffect, useState } from 'react'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { OrderStatus } from '@prisma/client'
import { StoreInfo } from './StoreInfo'
import { PlanInfo } from './PlanInfo'
import { ModalFooterPlan } from '../ModalFooter'
import { usePlanModal } from '@/store/plan'

interface ReviewStepProps {
    // total: number
}

export function ReviewStep({ }: ReviewStepProps) {
    const { createPlan, setStep, setDirection, closeModal, createPlanData, isSaving, mode, editingPlan } = usePlanModal()
    const { currentStore, currentStoreSlug } = useStore()
    const slug = currentStore?.slug || currentStoreSlug?.slug || ''

    const onSubmit = async () => {
        try {
            if (mode === 'edit' && editingPlan) {

            } else if (mode === 'create') {
                const res = await createPlan({
                    storeId: createPlanData?.storeId || '',
                    planId: createPlanData?.planId || '',
                }, slug)

                if (res) closeModal()
            }
        } catch (error) {
        }
    }

    // Reset ao abrir
    useEffect(() => {
        if ((mode === 'edit' || mode === 'view') && editingPlan) {

        } else {

        }
    }, [mode, editingPlan,])

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            <div className="flex flex-wrap items-center gap-2 text-lg font-medium">
                <Receipt className="h-5 w-5" />
                <h3>Revisar Pedido</h3>
            </div>

            <div className="space-y-4">
                <StoreInfo />

                <PlanInfo />
            </div>


            {mode !== 'view' && <ModalFooterPlan
                key={'step2'}
                loading={isSaving}
                onCancel={() => { }}
                onNext={onSubmit}
                onPrev={() => { setStep(1); setDirection(-1) }}
                textButton={'Salvar'}
            />}
        </motion.div>
    )
}