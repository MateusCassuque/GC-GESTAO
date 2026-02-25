'use client'

import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { ArrowLeft, Loader2, Save, X } from 'lucide-react'

interface ModalFooterProps {
    loading: boolean
    onCancel: () => void
    onPrev: () => void
    onNext: () => void
    textButton?: string
}

export function ModalFooter({ loading, onCancel, onPrev, onNext, textButton }: ModalFooterProps) {
    const { step } = useOrderModal()
    const getButtonText = () => {
        if (step === 1) return 'Ir a Produtos'
        if (step === 2) return 'Ir a Revisão'
        return textButton || 'Criar Pedido'
    }

    return (
        <div className="p-6 border-t bg-muted/10">
            <div className="flex justify-between gap-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={step > 1 ? onPrev : onCancel}
                >
                    {(step > 1 && step <= 3) ? <ArrowLeft /> : undefined}
                    {(step > 1 && step <= 3) ? 'Voltar' : 'Cancelar'}
                    {(step > 1 && step <= 3) ? undefined : <X />}
                </Button>

                <Button
                    type="button"
                    // form="customer-search"
                    disabled={loading}
                    className=""
                    onClick={(e) => { e.preventDefault(); onNext() }}
                >
                    {loading ? (
                        <>
                            Salvando...
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save />}
                        </>
                    ) : (
                        getButtonText()
                    )}
                </Button>
            </div>
        </div>
    )
}