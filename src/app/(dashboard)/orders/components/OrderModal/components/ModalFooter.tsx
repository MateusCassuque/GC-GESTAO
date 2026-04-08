'use client'

import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { ArrowLeft, ArrowRight, Loader2, Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ModalFooterProps {
    loading: boolean
    onCancel: () => void
    onPrev: () => void
    onNext: () => void
    textButton?: string
    notSave?: boolean
    notBack?: boolean
    stepSended?: number
}

export function ModalFooter({ loading, onCancel, onPrev, onNext, textButton, notSave, stepSended, notBack }: ModalFooterProps) {
    const { step: stepModal } = useOrderModal()
    const [step, setStep] = useState(1)


    useEffect(() => {
        if (stepSended) {
            setStep(stepSended)
        } else setStep(stepModal)
    }, [stepModal, stepSended])

    const getButtonText = () => {
        if (step === 1) return textButton || 'Ir a Produtos'
        if (step === 2) return textButton || 'Ir a Revisão'
        return textButton || 'Criar Pedido'
    }

    return (
        <div className="p-6 border-t bg-muted/10">
            <div className={`flex ${notBack?'justify-end': 'justify-between'} gap-4`}>
                {!notBack ? <Button
                    type="button"
                    variant="outline"
                    onClick={step > 1 ? onPrev : onCancel}
                >
                    {(step > 1 && step <= 4 || step === 6) ? <ArrowLeft /> : undefined}
                    {(step > 1 && step <= 4 || step === 6) ? 'Voltar' : 'Cancelar'}
                    {(step > 1 && step <= 4 || step === 6) ? undefined : <X />}
                </Button> : null}

                <Button
                    type="button"
                    // form="customer-search"
                    disabled={loading}
                    className=""
                    onClick={(e) => { e.preventDefault(); onNext() }}
                >
                    {loading && 'Salvando...'}
                    {!loading && getButtonText()}
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : notSave ? <ArrowRight /> : <Save />}
                </Button>
            </div>
        </div>
    )
}