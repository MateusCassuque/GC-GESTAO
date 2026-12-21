'use client'

import { useEffect } from 'react'
import {
    ArrowDownToLine,
    ArrowUpFromLine,
    Check,
    Info,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useStockMovement } from '@/store/stock/useStockModal'
import { ProductStepFooter } from './product-step-footer'

export const typesMove1 = [
    { label: 'Entrada de estoque', value: 'ENTRY' },
]

export const typesMove2 = [
    { label: 'Ajuste positivo', value: 'ADJUSTMENT_IN' },
    { label: 'Ajuste negativo', value: 'ADJUSTMENT_OUT' },
]

export const typesMove = typesMove1.concat(typesMove2)

interface MoveMeta {
    icon: LucideIcon
    title: string
    description: string
    tone: string
    iconTone: string
}

const MOVE_META: Record<string, MoveMeta> = {
    ENTRY: {
        icon: ArrowDownToLine,
        title: 'Entrada de stock',
        description:
            'Regista a quantidade inicial do produto na loja e cria o primeiro lote com o custo definido no passo anterior.',
        tone: 'border-emerald-500/30 bg-emerald-500/[0.06]',
        iconTone: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    },
    ADJUSTMENT_IN: {
        icon: ArrowDownToLine,
        title: 'Ajuste positivo',
        description:
            'Acrescenta unidades ao stock existente. Use quando há uma entrada extra, devolução ou correcção para mais.',
        tone: 'border-emerald-500/30 bg-emerald-500/[0.06]',
        iconTone: 'bg-emerald-500/12 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
    },
    ADJUSTMENT_OUT: {
        icon: ArrowUpFromLine,
        title: 'Ajuste negativo',
        description:
            'Retira unidades do stock existente. Use para corrigir perdas, quebras ou quantidades registadas a mais.',
        tone: 'border-rose-500/30 bg-rose-500/[0.06]',
        iconTone: 'bg-rose-500/12 text-rose-600 ring-rose-500/20 dark:text-rose-400',
    },
}

export default function StepMovementType() {
    const {
        type,
        typeModal,
        step,
        setLarge,
        setType,
        setStep,
        closeModal,
    } = useStockMovement()
    const types = typeModal === 'AJUST' ? typesMove2 : typesMove1
    const isCreate = typeModal === 'CREATE'

    useEffect(() => {
        setLarge(false)
    }, [step, setLarge])

    useEffect(() => {
        if (typeModal === 'CREATE' && !type) {
            setType('ENTRY')
        }
    }, [typeModal, type, setType])

    const handleNext = () => {
        if (!type) {
            toast.warning('Escolha o tipo de movimento para continuar')
            return
        }

        if (typeModal === 'AJUST') {
            setStep(2)
        } else {
            setStep(3)
        }
    }

    return (
        <>
            <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5">
                <div className="mb-4 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <Info className="size-4" />
                    </span>
                    <div>
                        <p className="text-sm font-semibold tracking-tight">
                            {isCreate
                                ? 'Passo 2 de 4 · Como o produto entra no stock'
                                : 'Passo 1 de 4 · Tipo de ajuste'}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {isCreate
                                ? 'O registo inicial é sempre uma entrada de stock. Confirme o tipo de movimento e avance para os detalhes do produto.'
                                : 'Escolha se pretende acrescentar ou retirar unidades ao stock actual do produto.'}
                        </p>
                    </div>
                </div>

                <div className="grid gap-3">
                    {types.map(item => {
                        const meta = MOVE_META[item.value]
                        const Icon = meta?.icon ?? ArrowDownToLine
                        const selected = type === item.value

                        return (
                            <button
                                key={item.value}
                                type="button"
                                onClick={() => setType(item.value as typeof type)}
                                aria-pressed={selected}
                                className={cn(
                                    'group flex w-full items-start gap-4 rounded-2xl border bg-card p-4 text-left shadow-xs transition-all hover:border-primary/30 hover:shadow-sm',
                                    selected
                                        ? cn(meta?.tone ?? 'border-primary/40 bg-primary/5', 'ring-2 ring-primary/15')
                                        : 'border-border'
                                )}
                            >
                                <span
                                    className={cn(
                                        'flex size-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                                        meta?.iconTone
                                    )}
                                >
                                    <Icon className="size-5" />
                                </span>

                                <span className="min-w-0 flex-1">
                                    <span className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm font-semibold tracking-tight">
                                            {meta?.title ?? item.label}
                                        </span>
                                        {selected ? (
                                            <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-semibold text-primary ring-1 ring-primary/20">
                                                Selecionado
                                            </span>
                                        ) : null}
                                    </span>
                                    <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                                        {meta?.description}
                                    </span>
                                </span>

                                <span
                                    aria-hidden
                                    className={cn(
                                        'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
                                        selected
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'border-border bg-background text-transparent'
                                    )}
                                >
                                    <Check className="size-3" />
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>

            <ProductStepFooter
                onBack={isCreate ? () => setStep(1) : undefined}
                onCancel={!isCreate ? closeModal : undefined}
                onNext={handleNext}
                nextLabel="Continuar"
                hint={
                    isCreate
                        ? 'Passo 2 de 4 · Pode voltar atrás sem perder os dados já preenchidos.'
                        : 'O ajuste fica registado no histórico de stock do produto.'
                }
            />
        </>
    )
}
