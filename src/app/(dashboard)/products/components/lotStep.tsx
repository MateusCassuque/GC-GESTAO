'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
    Boxes,
    Check,
    Info,
    Package,
    Plus,
} from 'lucide-react'
import { toast } from 'sonner'
import { Checkbox } from '@/components/ui/checkbox'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import { useStockMovement } from '@/store/stock/useStockModal'
import { parseVariants } from './product-utils'
import { ProductStepFooter } from './product-step-footer'
import StepProductHelp from './StepProductHelp'

export default function StepMovementLot() {
    const {
        setNewProductData,
        newProductData,
        setStep,
        setLarge,
        product,
    } = useStockMovement()

    const form = useForm({
        defaultValues: {
            notLot: Boolean(newProductData?.notLot),
        },
    })

    const notLot = form.watch('notLot')

    useEffect(() => {
        if (notLot) {
            setNewProductData({
                cost: undefined,
                price: undefined,
                stock: undefined,
                lotId: undefined,
                notLot: true,
            })
        } else {
            setNewProductData({
                cost: undefined,
                price: undefined,
                stock: undefined,
                notLot: false,
            })
        }
        setLarge(Boolean(notLot))
    }, [notLot, setNewProductData, setLarge])

    const toggleCard = (
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border bg-card p-4 shadow-xs transition-colors hover:bg-muted/30">
            <Checkbox
                checked={Boolean(notLot)}
                onCheckedChange={checked => form.setValue('notLot', Boolean(checked))}
                className="mt-0.5"
            />
            <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                    <Plus className="size-4 text-primary" />
                    Nova variante / novo lote
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                    Active esta opção para registar uma entrada com novos custos e preço de
                    venda, criando um novo lote em vez de ajustar um existente.
                </span>
            </span>
        </label>
    )

    if (notLot) {
        return (
            <StepProductHelp
                topSlot={
                    <div className="mb-5 space-y-4">
                        <div className="flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                <Info className="size-4" />
                            </span>
                            <div>
                                <p className="text-sm font-semibold tracking-tight">
                                    Passo 2 de 4 · Novo lote do produto
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                    Defina o custo e o preço desta nova entrada. A quantidade será
                                    somada ao stock do produto e ficará associada a um novo lote.
                                </p>
                            </div>
                        </div>
                        {toggleCard}
                    </div>
                }
                onBack={() => form.setValue('notLot', false)}
                nextLabel="Rever ajuste"
                hint="Passo 2 de 4 · Pode desmarcar a opção para escolher um lote existente."
            />
        )
    }

    const handleNext = () => {
        if (!newProductData?.lotId) {
            toast.warning('Selecione um lote ou active a opção de nova variante')
            return
        }
        setStep(3)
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
                            Passo 2 de 4 · Lote a ajustar
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            Escolha o lote existente que receberá o ajuste de stock ou crie uma
                            nova variante com novos custos.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    {toggleCard}

                    {product?.lots && product.lots.length > 0 ? (
                        <div className="grid gap-2.5">
                            {product.lots.map(lot => {
                                const selected = newProductData?.lotId === lot.id
                                const variants = parseVariants(
                                    (lot as { variante?: unknown }).variante
                                )

                                return (
                                    <button
                                        key={lot.id}
                                        type="button"
                                        onClick={() => {
                                            if (notLot) form.setValue('notLot', false)
                                            setNewProductData({
                                                lotId: lot.id,
                                                notLot: false,
                                            })
                                        }}
                                        aria-pressed={selected}
                                        className={cn(
                                            'flex w-full items-start gap-3 rounded-2xl border bg-card p-4 text-left shadow-xs transition-all hover:border-primary/30',
                                            selected
                                                ? 'border-primary/40 bg-primary/[0.04] ring-2 ring-primary/15'
                                                : 'border-border'
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'flex size-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset',
                                                selected
                                                    ? 'bg-primary/10 text-primary ring-primary/20'
                                                    : 'bg-muted/50 text-muted-foreground ring-border'
                                            )}
                                        >
                                            <Boxes className="size-4" />
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="flex flex-wrap items-center gap-2">
                                                <span className="font-mono text-xs font-semibold">
                                                    #{lot.id.slice(0, 10)}
                                                </span>
                                                {lot.expiryAt ? (
                                                    <span className="rounded-full border bg-muted/40 px-2 py-0.5 text-[10px] text-muted-foreground">
                                                        Validade{' '}
                                                        {formatDateNotTime(lot.expiryAt)}
                                                    </span>
                                                ) : null}
                                                {selected ? (
                                                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                                                        Selecionado
                                                    </span>
                                                ) : null}
                                            </span>

                                            <span className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-3">
                                                <span className="text-muted-foreground">
                                                    Custo:{' '}
                                                    <strong className="font-medium text-foreground">
                                                        {formatCurrency(lot.unitCost)}
                                                    </strong>
                                                </span>
                                                <span className="text-muted-foreground">
                                                    Quantidade:{' '}
                                                    <strong className="font-medium text-foreground">
                                                        {lot.quantity} un.
                                                    </strong>
                                                </span>
                                                <span className="text-muted-foreground">
                                                    Preço:{' '}
                                                    <strong className="font-medium text-foreground">
                                                        {formatCurrency(lot.sallerPrice)}
                                                    </strong>
                                                </span>
                                            </span>

                                            {variants.length > 0 ? (
                                                <span className="mt-2 flex flex-wrap gap-1.5">
                                                    {variants.map(variant => (
                                                        <span
                                                            key={variant}
                                                            className="rounded-full border bg-background px-2 py-0.5 text-[10px] text-muted-foreground"
                                                        >
                                                            {variant}
                                                        </span>
                                                    ))}
                                                </span>
                                            ) : null}
                                        </span>

                                        <span
                                            aria-hidden
                                            className={cn(
                                                'mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors',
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
                    ) : (
                        <div className="rounded-2xl border border-dashed bg-muted/20 px-5 py-8 text-center">
                            <span className="mx-auto flex size-11 items-center justify-center rounded-2xl bg-background text-muted-foreground ring-1 ring-border">
                                <Package className="size-5" />
                            </span>
                            <p className="mt-3 text-sm font-medium">
                                Este produto ainda não tem lotes registados
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Active a opção acima para criar a primeira entrada com custos.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <ProductStepFooter
                onBack={() => setStep(1)}
                onNext={handleNext}
                nextLabel="Continuar"
                hint="Passo 2 de 4 · O lote escolhido recebe o ajuste no passo seguinte."
            />
        </>
    )
}
