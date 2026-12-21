'use client'

import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { usePlanModal } from '@/store/plan'
import { ArrowLeft, ArrowRight, Loader2, Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ModalFooterProps {
    loading: boolean
    onCancel: () => void
    onPrev: () => void
    onNext: () => void
    textButton?: string
    notSave?: boolean
    stepSended?: number
}

export function ModalFooterPlan({ loading, onCancel, onPrev, onNext, textButton, notSave, stepSended }: ModalFooterProps) {
    const { step: stepModal } = usePlanModal()
    const [step, setStep] = useState(1)


    useEffect(() => {
        if (stepSended) {
            setStep(stepSended)
        } else setStep(stepModal)
    }, [stepModal, stepSended])

    const getButtonText = () => {
        return textButton || 'Criar Pedido'
    }

    return (
        <div className="border-t bg-muted/10 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={step > 1 ? onPrev : onCancel}
                >
                    {(step > 1) ? <ArrowLeft /> : undefined}
                    {(step > 1) ? 'Voltar' : 'Cancelar'}
                    {(step > 1) ? undefined : <X />}
                </Button>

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