'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { CreditCardIcon } from 'lucide-react'
import Link from 'next/link'

interface BalanceCardProps {
  balance: number
}

export function BalanceCard({ balance }: BalanceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="rounded-2xl shadow-xs shadow-gray-600">
        <CardContent className="py-2 px-8 flex flex-col items-center justify-between gap-2">
          <div>
            <p className="text-sm text-muted-foreground">Saldo atual</p>
            <p className="text-2xl font-semibold">
              {balance.toLocaleString()} créditos
            </p>
          </div>

          <Button asChild>
            <Link href={'/wallet/topup'}>
              Carregar saldo
              <CreditCardIcon />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}