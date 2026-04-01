'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrderStepsProps {
    currentStep: number
}

const steps = [
    { number: 1, label: 'Plano' },
    { number: 2, label: 'Revisão' },
]

export function OrderSteps({ currentStep }: OrderStepsProps) {
    return (
        <>
            <div className="flex flex-wrap items-center justify-between">
                {steps.map((step) => (
                    <div key={step.number} className="flex flex-wrap items-center flex-1">
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full flex flex-wrap items-center justify-center text-sm font-medium transition-colors",
                                currentStep > step.number
                                    ? "bg-primary text-primary-foreground"
                                    : currentStep === step.number
                                        ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                                        : "bg-muted text-muted-foreground"
                            )}
                        >
                            {currentStep > step.number ? <Check className="h-4 w-4" /> : step.number}
                        </div>
                        {step.number < 2 && (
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
            <div className="flex flex-wrap justify-between mt-2 text-xs text-muted-foreground">
                {steps.map((step) => (
                    <span key={step.number}>{step.label}</span>
                ))}
            </div>
        </>
    )
}