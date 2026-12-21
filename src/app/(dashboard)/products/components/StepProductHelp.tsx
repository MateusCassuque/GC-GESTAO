'use client'

import {
    Calculator,
    CircleDollarSign,
    Info,
    Megaphone,
    Package,
    Receipt,
    ShoppingBag,
    Tag,
    Truck,
    Wallet,
} from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import z from 'zod'
import type { ReactNode } from 'react'
import {
    Form,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Label } from '@/components/ui/label'
import { formatCurrency } from '@/lib/utils'
import { useStockMovement } from '@/store/stock/useStockModal'
import { FieldInput } from './product-form-field'
import { ProductStepFooter } from './product-step-footer'
import { computeStockThresholds } from './product-utils'

const parseNumber = (value?: string) => {
    if (!value) return 0
    const parsed = Number.parseFloat(value.replace(',', '.'))
    return Number.isFinite(parsed) ? parsed : 0
}

const requiredNumber = (message: string) =>
    z
        .string()
        .min(1, message)
        .refine(value => Number.isFinite(Number.parseFloat(value.replace(',', '.'))), {
            message: 'Introduza um número válido',
        })

const optionalNumber = z
    .string()
    .optional()
    .refine(
        value =>
            !value ||
            (Number.isFinite(Number.parseFloat(value.replace(',', '.'))) &&
                Number.parseFloat(value.replace(',', '.')) >= 0),
        { message: 'Introduza um valor válido' }
    )

const schema = z.object({
    name: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres'),
    custoUnit: requiredNumber('O custo é obrigatório').refine(
        value => Number.parseFloat(value.replace(',', '.')) >= 0,
        'O custo não pode ser negativo'
    ),
    preco: requiredNumber('O preço é obrigatório').refine(
        value => Number.parseFloat(value.replace(',', '.')) > 0,
        'O preço deve ser maior que zero'
    ),
    quantidade: requiredNumber('A quantidade é obrigatória').refine(value => {
        const parsed = Number.parseFloat(value.replace(',', '.'))
        return Number.isInteger(parsed) && parsed > 0
    }, 'Indique um número inteiro positivo'),
    imposto: optionalNumber,
    marketin: optionalNumber,
    frete: optionalNumber,
    outrosCustos: optionalNumber,
})

type SchemaType = z.infer<typeof schema>

interface StepProductHelpProps {
    onBack?: () => void
    onCancel?: () => void
    nextLabel?: string
    hint?: ReactNode
    topSlot?: ReactNode
}

export default function StepProductHelp({
    onBack,
    onCancel,
    nextLabel,
    hint,
    topSlot,
}: StepProductHelpProps) {
    const {
        newProductData,
        setNewProductData,
        setStep,
        step,
        typeModal,
        setType,
        closeModal,
        product,
    } = useStockMovement()

    const isCreate = typeModal === 'CREATE'

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: newProductData?.name || product?.name || '',
            preco:
                newProductData?.price !== undefined
                    ? String(newProductData.price)
                    : product?.price !== undefined
                      ? String(product.price)
                      : '',
            custoUnit:
                newProductData?.cost !== undefined
                    ? String(newProductData.cost)
                    : '',
            quantidade:
                newProductData?.stock !== undefined
                    ? String(newProductData.stock)
                    : '',
            imposto: '',
            marketin: '',
            frete: '',
            outrosCustos: '',
        },
    })

    const cost = form.watch('custoUnit')
    const price = form.watch('preco')
    const taxes = form.watch('imposto')
    const freight = form.watch('frete')
    const marketing = form.watch('marketin')
    const stock = form.watch('quantidade')
    const extras = form.watch('outrosCustos')

    const quantityValue = parseNumber(stock)
    const effectiveQuantity = quantityValue > 0 ? quantityValue : 1
    const baseCost = parseNumber(cost)
    const priceValue = parseNumber(price)

    const unitCost =
        baseCost +
        (parseNumber(taxes) +
            parseNumber(freight) +
            parseNumber(marketing) +
            parseNumber(extras)) /
            effectiveQuantity
    const totalCost = unitCost * effectiveQuantity
    const margin =
        priceValue > 0 ? ((priceValue - unitCost) / priceValue) * 100 : 0
    const unitProfit = priceValue - unitCost
    const totalProfit = unitProfit * effectiveQuantity

    const marginTone =
        priceValue <= 0
            ? {
                  label: 'A calcular',
                  pill: 'bg-muted text-muted-foreground ring-border',
                  bar: 'bg-muted-foreground/50',
                  text: 'text-muted-foreground',
                  message:
                      'Introduza o preço de venda para calcular a margem do produto.',
              }
            : margin <= 14
              ? {
                    label: 'Margem crítica',
                    pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
                    bar: 'bg-rose-500',
                    text: 'text-rose-600 dark:text-rose-400',
                    message:
                        'Margem muito baixa — reveja os custos ou aumente o preço de venda.',
                }
              : margin < 35
                ? {
                      label: 'Margem equilibrada',
                      pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
                      bar: 'bg-amber-500',
                      text: 'text-amber-600 dark:text-amber-400',
                      message:
                          'Margem aceitável, mas ainda com espaço para melhorar.',
                  }
                : {
                      label: 'Margem saudável',
                      pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
                      bar: 'bg-emerald-500',
                      text: 'text-emerald-600 dark:text-emerald-400',
                      message: 'Boa margem — o produto mostra-se viável a este preço.',
                  }

    const handleSubmit = form.handleSubmit(data => {
        const parsedQuantity = Number.parseInt(data.quantidade, 10)
        const finalUnitCost = Math.round(unitCost * 100) / 100
        const { slowStock, middleStock } = computeStockThresholds(parsedQuantity)

        setNewProductData({
            name: data.name.trim(),
            cost: finalUnitCost,
            price: parseNumber(data.preco),
            stock: parsedQuantity,
            ...(typeModal === 'CREATE' ? { slowStock, middleStock } : {}),
        })

        if (typeModal === 'CREATE') {
            // O registo inicial é sempre uma entrada de stock; os limites são
            // calculados a partir da quantidade inicial.
            setType('ENTRY')
            setStep(2)
        } else if (step === 2) {
            // Novo lote num ajuste: segue directamente para a revisão.
            setStep(4)
        } else {
            setStep(step + 1)
        }
    })

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={handleSubmit}
                    className="flex-1 px-4 py-4 sm:px-6 sm:py-5"
                >
                    {topSlot}

                    {isCreate ? (
                        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                <Info className="size-4" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-semibold tracking-tight">
                                    Passo 1 de 3 · Viabilidade do produto
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                    Comece pelos números: indique o custo real, o preço de venda
                                    e a quantidade inicial. A margem e os limites de stock são
                                    calculados automaticamente. Depois completa os detalhes e
                                    revê tudo antes de guardar.
                                </p>
                            </div>
                        </div>
                    ) : null}

                    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
                        <div className="space-y-5">
                            <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                                <header className="mb-4">
                                    <h3 className="text-sm font-semibold tracking-tight">
                                        Dados essenciais
                                    </h3>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Nome, custo de aquisição, preço de venda e quantidade inicial.
                                    </p>
                                </header>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <FormField
                                        name="name"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel>
                                                    Nome do produto{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <FieldInput
                                                    {...field}
                                                    icon={Package}
                                                    placeholder="Ex.: Camiseta básica algodão"
                                                    autoComplete="off"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="custoUnit"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Custo de aquisição / produção{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <FieldInput
                                                    {...field}
                                                    icon={Wallet}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormDescription>
                                                    Custo por unidade, sem custos adicionais.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="preco"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Preço de venda{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <FieldInput
                                                    {...field}
                                                    icon={Tag}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormDescription>
                                                    Valor cobrado ao cliente por unidade.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="quantidade"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Quantidade inicial{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <FieldInput
                                                    {...field}
                                                    icon={ShoppingBag}
                                                    type="number"
                                                    min={1}
                                                    step="1"
                                                    placeholder="Ex.: 10"
                                                    suffix="un."
                                                />
                                                <FormDescription>
                                                    Unidades disponíveis no primeiro lote.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </section>

                            <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                                <header className="mb-4 flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-sm font-semibold tracking-tight">
                                            Custos adicionais
                                        </h3>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            Opcional — valores totais rateados pela quantidade inicial.
                                        </p>
                                    </div>
                                    <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                        Opcional
                                    </span>
                                </header>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <FormField
                                        name="imposto"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <Label className="text-xs font-medium text-muted-foreground">
                                                    Impostos
                                                </Label>
                                                <FieldInput
                                                    {...field}
                                                    icon={Receipt}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="frete"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <Label className="text-xs font-medium text-muted-foreground">
                                                    Frete
                                                </Label>
                                                <FieldInput
                                                    {...field}
                                                    icon={Truck}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="marketin"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <Label className="text-xs font-medium text-muted-foreground">
                                                    Marketing
                                                </Label>
                                                <FieldInput
                                                    {...field}
                                                    icon={Megaphone}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        name="outrosCustos"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <Label className="text-xs font-medium text-muted-foreground">
                                                    Outros custos
                                                </Label>
                                                <FieldInput
                                                    {...field}
                                                    icon={CircleDollarSign}
                                                    type="number"
                                                    min={0}
                                                    step="0.01"
                                                    placeholder="0,00"
                                                    suffix="AOA"
                                                />
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </section>
                        </div>

                        <aside className="h-fit lg:sticky lg:top-0">
                            <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
                                <div className="flex items-center justify-between gap-3 border-b bg-muted/25 px-4 py-3.5">
                                    <div className="flex items-center gap-2">
                                        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <Calculator className="size-4" />
                                        </span>
                                        <h3 className="text-sm font-semibold tracking-tight">
                                            Resumo financeiro
                                        </h3>
                                    </div>
                                    <span
                                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${marginTone.pill}`}
                                    >
                                        {marginTone.label}
                                    </span>
                                </div>

                                <div className="space-y-4 p-4">
                                    <div>
                                        <div className="flex items-end justify-between gap-2">
                                            <span className="text-xs text-muted-foreground">
                                                Margem estimada
                                            </span>
                                            <span
                                                className={`text-2xl font-semibold leading-none tracking-tight tabular-nums ${marginTone.text}`}
                                            >
                                                {priceValue > 0
                                                    ? `${margin.toFixed(1)}%`
                                                    : '—'}
                                            </span>
                                        </div>
                                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                            <div
                                                className={`h-full rounded-full transition-all duration-300 ${marginTone.bar}`}
                                                style={{
                                                    width: `${Math.min(100, Math.max(0, margin))}%`,
                                                }}
                                            />
                                        </div>
                                        <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                                            {marginTone.message}
                                        </p>
                                    </div>

                                    <dl className="space-y-2.5 text-sm">
                                        <div className="flex items-center justify-between gap-3">
                                            <dt className="text-muted-foreground">
                                                Custo unitário
                                            </dt>
                                            <dd className="font-medium tabular-nums">
                                                {formatCurrency(unitCost)}
                                            </dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <dt className="text-muted-foreground">
                                                Custo total do lote
                                            </dt>
                                            <dd className="text-right">
                                                <span className="block font-medium tabular-nums">
                                                    {formatCurrency(totalCost)}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground">
                                                    {quantityValue > 0
                                                        ? `${quantityValue} un.`
                                                        : 'quantidade por definir'}
                                                </span>
                                            </dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <dt className="text-muted-foreground">
                                                Preço de venda
                                            </dt>
                                            <dd className="font-medium tabular-nums">
                                                {formatCurrency(priceValue)}
                                            </dd>
                                        </div>
                                        <div className="flex items-center justify-between gap-3 border-t pt-2.5">
                                            <dt className="text-muted-foreground">
                                                Lucro por unidade
                                            </dt>
                                            <dd
                                                className={`font-semibold tabular-nums ${marginTone.text}`}
                                            >
                                                {formatCurrency(unitProfit)}
                                            </dd>
                                        </div>
                                    </dl>

                                    <div className="rounded-xl bg-muted/40 p-3 ring-1 ring-inset ring-border/70">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                            Lucro total estimado
                                        </p>
                                        <p
                                            className={`mt-1 text-lg font-semibold tabular-nums ${marginTone.text}`}
                                        >
                                            {formatCurrency(totalProfit)}
                                        </p>
                                    </div>

                                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                                        Impostos, frete, marketing e outros custos entram no custo
                                        unitário depois de divididos pela quantidade.
                                    </p>
                                </div>
                            </div>
                        </aside>
                    </div>
                </form>
            </Form>

            <ProductStepFooter
                onCancel={
                    onCancel ?? (isCreate ? closeModal : undefined)
                }
                onBack={
                    onBack ??
                    (isCreate
                        ? undefined
                        : () => setStep(Math.max(1, step - 1)))
                }
                onNext={() => handleSubmit()}
                nextLabel={nextLabel ?? (isCreate ? 'Continuar' : 'Próximo')}
                hint={
                    hint ??
                    (isCreate
                        ? 'Passo 1 de 3 · A entrada de stock é registada automaticamente.'
                        : undefined)
                }
            />
        </>
    )
}
