'use client'

import { motion } from 'framer-motion'
import { Receipt } from 'lucide-react'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { StoreInfo } from './StoreInfo'
import { PlanInfo } from './PlanInfo'
import { ModalFooterPlan } from '../ModalFooter'
import { usePlanModal } from '@/store/plan'
import { useRouter } from 'next/navigation'

export function ReviewStep() {
    const { createPlan, setStep, setDirection, closeModal, createPlanData, isSaving, mode } = usePlanModal()
    const { currentStore, currentStoreSlug } = useStore()
    const router = useRouter()
    const isUpdate = mode === 'edit'

    const onSubmit = async () => {
        try {
            if (!createPlanData?.planId) return toast.warning('Selecione um plano antes de continuar')

            const res = await createPlan({
                storeId: createPlanData.storeId || currentStore?.id || currentStoreSlug?.id || '',
                planId: createPlanData.planId,
            })

            if (res.success) {
                closeModal()
                if (res.paymentId) {
                    router.push(`/payments/${res.paymentId}`)
                }
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            <div className="flex flex-wrap items-center gap-2 text-lg font-medium">
                <Receipt className="h-5 w-5" />
                <h3>{isUpdate ? 'Confirmar actualização' : 'Confirmar subscrição'}</h3>
            </div>

            <div className="space-y-4">
                <StoreInfo />

                <PlanInfo />
            </div>

            <p className="rounded-xl border border-dashed bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
                {isUpdate
                    ? 'Será gerado um pedido de pagamento pendente. A loja fica inactiva até confirmares o pagamento na página de pagamentos.'
                    : 'Será gerado um pedido de pagamento pendente. Confirma o pagamento para activar a loja.'}
            </p>

            <ModalFooterPlan
                loading={isSaving}
                onCancel={closeModal}
                onPrev={() => { setStep(1); setDirection(-1) }}
                onNext={onSubmit}
                textButton={isUpdate ? 'Actualizar plano' : 'Confirmar plano'}
            />
        </motion.div>
    )
}
