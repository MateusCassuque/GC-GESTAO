'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useOrderModal } from '@/store/orderModalStore'
import { useMemo } from 'react'

interface OrderStepsProps {
    currentStep: number
}

const steps = [
    { number: 1, label: 'Cliente' },
    { number: 2, label: 'Produtos' },
    { number: 3, label: 'Entrega' },
    { number: 4, label: 'Revisão' },
]

export function OrderSteps({ currentStep }: OrderStepsProps) {
    const { mode } = useOrderModal()

    const stepsList = useMemo(() => {
        return mode === 'buy' ? steps.filter(st => st.label != 'Cliente') : steps
    }, [mode])

    return (
        <>
            <div className="flex items-center justify-between">
                {stepsList.map((step) => (
                    <div key={step.number} className="flex items-center flex-1">
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                                currentStep > step.number
                                    ? "bg-primary text-primary-foreground"
                                    : currentStep === step.number
                                        ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                                        : "bg-muted text-muted-foreground"
                            )}
                        >
                            {currentStep > step.number ? <Check className="h-4 w-4" /> : step.number}
                        </div>
                        {step.number < steps.length && (
                            <div
                                className={cn(
                                    "flex-1 h-1 mx-2 rounded",
                                    currentStep > step.number ? "bg-primary" : "bg-muted"
                                )}
                            />
                        )}
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                {stepsList.map((step) => (
                    <span key={step.number}>{step.label}</span>
                ))}
            </div>
        </>
    )
}