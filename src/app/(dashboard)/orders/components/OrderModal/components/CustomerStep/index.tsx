'use client'

import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import { CustomerSearch } from './CustomerSearch'
import { NewCustomerForm } from './NewCustomerForm'
import { useCreateOrderModal } from '@/store/orderModalStore'
import { useEffect } from 'react'

interface CustomerStepProps {
  showNewCustomer: boolean
  onShowNewCustomer: (value: boolean) => void
}

export function CustomerStep({ showNewCustomer, onShowNewCustomer, }: CustomerStepProps) {
  const { createOrderData } = useCreateOrderModal()

  useEffect(() => {
    if (createOrderData?.customer?.name) onShowNewCustomer(true)
  }, [])

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-2 text-lg font-medium">
          <User className="h-5 w-5" />
          <h3>Informações do Cliente</h3>
        </div>

        {!showNewCustomer ? (
          <div className="not-sm:w-[95%]">
            <CustomerSearch
              onShowNewCustomer={() => onShowNewCustomer(true)}
            />
          </div>
        ) : (
          <div className="not-sm:w-[95%]">
            <NewCustomerForm
              onCancel={() => onShowNewCustomer(false)}
            />
          </div>
        )}
      </motion.div>
    </>
  )
}