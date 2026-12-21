'use client'

import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Loader2, Save, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProductStepFooterProps {
    loading?: boolean
    onBack?: () => void
    onCancel?: () => void
    onNext: () => void
    nextLabel?: string
    nextIcon?: 'arrow' | 'save'
    hint?: ReactNode
    className?: string
    nextDisabled?: boolean
}

/** Barra de acções fixa na base dos passos do modal de produto. */
export function ProductStepFooter({
    loading = false,
    onBack,
    onCancel,
    onNext,
    nextLabel = 'Continuar',
    nextIcon = 'arrow',
    hint,
    className,
    nextDisabled = false,
}: ProductStepFooterProps) {
    return (
        <div
            className={cn(
                'sticky bottom-0 z-20 mt-auto flex flex-col gap-3 border-t bg-background/95 px-4 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 sm:flex-row sm:items-center sm:justify-between sm:px-6',
                className
            )}
        >
            <div className="hidden min-w-0 text-xs leading-relaxed text-muted-foreground sm:block">
                {hint}
            </div>

            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
                {onBack ? (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onBack}
                        disabled={loading}
                        className="rounded-xl"
                    >
                        <ArrowLeft className="size-4" />
                        Voltar
                    </Button>
                ) : onCancel ? (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={loading}
                        className="rounded-xl"
                    >
                        <X className="size-4" />
                        Cancelar
                    </Button>
                ) : null}

                <Button
                    type="button"
                    onClick={onNext}
                    disabled={loading || nextDisabled}
                    className="min-w-32 rounded-xl"
                >
                    {loading ? (
                        <>
                            <Loader2 className="size-4 animate-spin" />
                            A processar...
                        </>
                    ) : (
                        <>
                            {nextLabel}
                            {nextIcon === 'save' ? (
                                <Save className="size-4" />
                            ) : (
                                <ArrowRight className="size-4" />
                            )}
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
