'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { usePropostaStore } from '@/store'
import { CreditCardIcon, Loader2, Send } from 'lucide-react'
import Link from 'next/link'

interface ConfirmJobModalProps {
  open: boolean
  onClose: () => void
  projectTitle: string
  budget: number
  balance: number
  onConfirm: () => void
}

export function ConfirmJobModal({ open, onClose, projectTitle, budget, balance, onConfirm }: ConfirmJobModalProps) {
  const { loading } = usePropostaStore()
  const commission = Math.round(budget * 0.1)
  const balanceAfter = balance - commission

  const insufficient = balance < commission

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>Confirmar trabalho</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          <p>
            Você foi escolhido para o projeto{' '}
            <strong>{projectTitle}</strong>.
          </p>

          <div className="rounded-xl border p-4 space-y-2">
            <div className="flex justify-between">
              <span>Valor do projeto</span>
              <span>{budget.toLocaleString()} Kz</span>
            </div>

            <div className="flex justify-between font-medium">
              <span>Consumo de créditos (10%)</span>
              <span>{commission.toLocaleString()} AO</span>
            </div>

            <div className="flex justify-between">
              <span>Saldo atual</span>
              <span>{balance.toLocaleString()} AO</span>
            </div>

            <div className="flex justify-between">
              <span>Saldo após confirmação</span>
              <span className={balanceAfter < 0 ? 'text-destructive' : ''}>
                {balanceAfter.toLocaleString()} AO
              </span>
            </div>
          </div>

          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✔️ Pagamento direto com o cliente</li>
            <li>✔️ Sem mensalidades</li>
            <li>✔️ Só paga porque ganhou</li>
          </ul>

          {insufficient && (
            <div className="">
              <p className="text-sm text-destructive">Saldo insuficiente para confirmar este trabalho.</p>
              <Button asChild className='mx-4 mt-1 animate-in'>
                <Link href={'/wallet/topup'}>
                  Carregar saldo
                  <CreditCardIcon />
                </Link>
              </Button>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" onClick={onClose}>
              Cancelar
            </Button>

            <Button
              disabled={insufficient || loading}
              onClick={onConfirm}
            >
              Confirmar e avançar
              {loading ? <Loader2 className='animate-spin' /> : <Send />}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}