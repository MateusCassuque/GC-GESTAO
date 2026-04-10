'use client'

import { motion } from 'framer-motion'
import { CreditCard, User } from 'lucide-react'
import { useCreateOrderModal } from '@/store/orderModalStore'
import { useEffect } from 'react'
import { ModalFooterPlan } from '../ModalFooter'
import { usePlanModal } from '@/store/plan'
import { useStore } from '@/store'
import { toast } from 'sonner'
import { LogoLoading } from '@/components/layout'
import Pricing, { IPlan } from '@/app/(home)/components/home/components/landing/pricing'



export function PlanStep() {
  const { createPlanData, setPlanData, setStep } = usePlanModal()
  const { currentStore, currentStoreSlug } = useStore()
  const storeId = currentStore?.id || currentStoreSlug?.id || ''

  const handleSelect = (plan: IPlan) => {
    setPlanData({
      storeId,
      planId: plan.id
    })
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6 mb-10"
      >
        <div className="flex items-center gap-2 text-lg font-medium">
          <CreditCard className="h-5 w-5" />
          <h3>Escolha Plano</h3>
        </div>

        <Pricing isRegister onSelect={handleSelect} />
      </motion.div>


      <ModalFooterPlan
        loading={false}
        onCancel={() => { }}
        onPrev={() => { }}
        notSave
        onNext={() => {
          if (!createPlanData) return toast.warning('Selecione o plano antes de seguir')
          setStep(2)
        }}
        key={'plan'}
        textButton='Proxímo'
      />
    </>
  )
}