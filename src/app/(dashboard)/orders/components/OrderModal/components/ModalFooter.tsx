'use client'

import { Button } from '@/components/ui/button'
import { useOrderModal } from '@/store/orderModalStore'
import { ArrowLeft, ArrowRight, Loader2, Save, X } from 'lucide-react'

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

/**
 * Rodapé fixo (sticky) dos passos do formulário de pedido.
 * O botão principal adapta o texto e o ícone ao passo/modo actual.
 */
export function ModalFooter({ loading, onCancel, onPrev, onNext, textButton, notSave, stepSended, notBack }: ModalFooterProps) {
    const { step: stepModal, mode } = useOrderModal()
    const step = stepSended ?? stepModal

    const defaultNextLabel = () => {
        if (step <= 1) return 'Continuar'
        if (step === 2) return 'Continuar'
        if (step === 3) return mode === 'delivery' ? 'Atribuir entregador' : 'Ir para revisão'
        if (step >= 4) {
            if (mode === 'edit') return 'Guardar alterações'
            if (mode === 'buy') return 'Finalizar compra'
            return 'Criar pedido'
        }
        return 'Continuar'
    }

    const nextLabel = textButton || defaultNextLabel()
    const showArrow = notSave ?? step < 4
    const canGoBack = step > 1 && step <= 4

    return (
        <div
            className={`sticky bottom-0 z-10 -mx-4 mt-6 flex flex-col-reverse gap-2 border-t bg-background/95 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:-mx-6 sm:flex-row sm:items-center sm:px-6 ${
                notBack ? 'sm:justify-end' : 'sm:justify-between'
            }`}
        >
            {!notBack ? (
                <Button
                    type="button"
                    variant="outline"
                    onClick={canGoBack ? onPrev : onCancel}
                    disabled={loading}
                    className="h-10 rounded-xl px-4 sm:w-auto"
                >
                    {canGoBack ? (
                        <>
                            <ArrowLeft className="size-4" />
                            Voltar
                        </>
                    ) : (
                        <>
                            <X className="size-4" />
                            Cancelar
                        </>
                    )}
                </Button>
            ) : null}

            <Button
                type="button"
                disabled={loading}
                onClick={(event) => {
                    event.preventDefault()
                    onNext()
                }}
                className="h-10 min-w-32 rounded-xl px-5 sm:ml-auto"
            >
                {loading ? (
                    <>
                        <Loader2 className="size-4 animate-spin" />
                        A processar...
                    </>
                ) : (
                    <>
                        {nextLabel}
                        {showArrow ? <ArrowRight className="size-4" /> : <Save className="size-4" />}
                    </>
                )}
            </Button>
        </div>
    )
}
