'use client'

import { SetStateAction, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { SelectWithIcon } from '../lib'
import { CreditCard } from 'lucide-react'
import { motion } from 'framer-motion'

interface AdminAdjustBalanceModalProps {
    open: boolean
    onClose: () => void
    user: any
}

export function AdminAdjustBalanceModal({ open, onClose, user }: AdminAdjustBalanceModalProps) {
    const [value, setValue] = useState(0)
    const [action, setAction] = useState<'credit' | 'debit'>('credit')
    const [reason, setReason] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit() {
        try {
            setLoading(true)
            // Aqui você chamaria uma server action para atualizar saldo
            toast.success(`Saldo de ${user.name} atualizado com sucesso!`)
            onClose()
        } catch (err) {
            toast.error('Erro ao atualizar saldo')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="rounded-2xl">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="bg-background p-6 rounded-2xl shadow-xl"
                >
                    <DialogHeader>
                        <DialogTitle>Ajustar saldo — {user.name}</DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col gap-3 mt-2">
                        <Input
                            type="number"
                            placeholder="Valor"
                            value={value}
                            onChange={e => setValue(Number(e.target.value))}
                        />

                        <SelectWithIcon
                            placeholder='Operação'
                            options={[{ value: 'credit', label: 'Creditar' }, { value: 'debit', label: 'Debitar' }]}
                            onChange={(e) => { setAction(e as SetStateAction<"credit" | "debit">) }}
                            icon={CreditCard}
                            value={action}
                        />

                        <Textarea placeholder="Motivo / Observação" value={reason} onChange={e => setReason(e.target.value)} />
                        <Button onClick={handleSubmit} disabled={loading}>
                            {loading ? 'Processando...' : 'Confirmar'}
                        </Button>
                    </div>
                </motion.div>
            </DialogContent>
        </Dialog>
    )
}