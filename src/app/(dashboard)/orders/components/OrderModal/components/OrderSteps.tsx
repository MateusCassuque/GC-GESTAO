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
        return mode === 'buy' ? steps.filter(step => step.number !== 1) : steps
    }, [mode])

    return (
        <ol className="flex items-start" aria-label="Progresso do pedido">
            {stepsList.map((step, index) => {
                const complete = currentStep > step.number
                const active = currentStep === step.number
                const last = index === stepsList.length - 1

                return (
                    <li
                        key={step.number}
                        className={cn('flex min-w-0 items-start', !last && 'flex-1')}
                        aria-current={active ? 'step' : undefined}
                    >
                        <div className="flex w-12 shrink-0 flex-col items-center gap-1.5 sm:w-16">
                            <span
                                className={cn(
                                    'flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300',
                                    complete
                                        ? 'bg-primary text-primary-foreground'
                                        : active
                                            ? 'bg-primary text-primary-foreground ring-4 ring-primary/15'
                                            : 'bg-muted text-muted-foreground ring-1 ring-border'
                                )}
                            >
                                {complete ? <Check className="size-4" strokeWidth={2.5} /> : index + 1}
                            </span>
                            <span
                                className={cn(
                                    'truncate text-[11px] font-medium leading-none sm:text-xs',
                                    active || complete ? 'text-foreground' : 'text-muted-foreground'
                                )}
                            >
                                {step.label}
                            </span>
                        </div>

                        {!last ? (
                            <div className="mt-4 h-0.5 min-w-4 flex-1 overflow-hidden rounded-full bg-muted">
                                <div
                                    className={cn(
                                        'h-full rounded-full bg-primary transition-all duration-500',
                                        complete ? 'w-full' : 'w-0'
                                    )}
                                />
                            </div>
                        ) : null}
                    </li>
                )
            })}
        </ol>
    )
}
