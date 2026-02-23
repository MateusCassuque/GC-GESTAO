'use client'

import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { Loader2 } from 'lucide-react'

interface ModalFooterProps {
    loading: boolean
    onCancel: () => void
    onPrev: () => void
    onNext: () => void
}

export function ModalFooter({ loading, onCancel, onPrev, onNext }: ModalFooterProps) {
    const { step } = useOrderModal()
    const getButtonText = () => {
        if (step === 1) return 'Continuar para Produtos'
        if (step === 2) return 'Continuar para Revisão'
        return 'Criar Pedido'
    }

    return (
        <div className="p-6 border-t bg-muted/10">
            <div className="flex justify-between gap-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={step > 1 ? onPrev : onCancel}
                >
                    {step > 1 ? 'Voltar' : 'Cancelar'}
                </Button>

                <Button
                    type="button"
                    // form="customer-search"
                    disabled={loading}
                    className="min-w-40"
                    onClick={(e) => { e.preventDefault(); onNext() }}
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Salvando...
                        </>
                    ) : (
                        getButtonText()
                    )}
                </Button>
            </div>
        </div>
    )
}