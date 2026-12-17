'use client'

import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import { CustomerSearch } from './CustomerSearch'
import { NewCustomerForm } from './NewCustomerForm'

interface CustomerStepProps {
  showNewCustomer: boolean
  onShowNewCustomer: (value: boolean) => void
}

export function CustomerStep({ showNewCustomer, onShowNewCustomer }: CustomerStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <User className="size-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-tight tracking-tight">Informações do cliente</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {showNewCustomer
              ? 'Registe os dados do novo cliente para continuar o pedido.'
              : 'Seleccione um cliente existente ou registe um novo.'}
          </p>
        </div>
      </div>

      {!showNewCustomer ? (
        <CustomerSearch onShowNewCustomer={onShowNewCustomer} />
      ) : (
        <NewCustomerForm onCancel={() => onShowNewCustomer(false)} />
      )}
    </motion.div>
  )
}
