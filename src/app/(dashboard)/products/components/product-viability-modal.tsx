'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
    Calculator,
    CheckCircle2,
    CircleDollarSign,
    Megaphone,
    Receipt,
    RefreshCw,
    Save,
    Tag,
    Truck,
    Wallet,
    type LucideIcon,
} from 'lucide-react'
import { toast } from 'sonner'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn, formatCurrency } from '@/lib/utils'
import {
    computeProductViability,
    roundMoney,
    type ProductViabilityInput,
} from '@/lib/product-viability'
import type { IProduto } from '@/types'
import { useStock } from '@/store'
import { FieldInput } from './product-form-field'
import type { ProductMetrics } from '../[pId]/components/product-metrics'

interface ProductViabilityModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    product: IProduto
    metrics: ProductMetrics
    onSaved?: () => void | Promise<void>
}

type ViabilityFieldKey =
    | 'cost'
    | 'price'
    | 'quantity'
    | 'taxes'
    | 'freight'
    | 'marketing'
    | 'others'

type ViabilityForm = Record<ViabilityFieldKey, string>
type ViabilityErrors = Partial<Record<ViabilityFieldKey, string>>

const parseNumber = (value: string) => {
    const normalized = value.trim().replace(',', '.')
    if (!normalized) return 0
    const parsed = Number.parseFloat(normalized)
    return Number.isFinite(parsed) ? parsed : 0
}

const parseStrictNumber = (value: string) => {
    const normalized = value.trim().replace(',', '.')
    if (!normalized) return Number.NaN
    const parsed = Number.parseFloat(normalized)
    return Number.isFinite(parsed) ? parsed : Number.NaN
}

function buildInitialForm(
    product: IProduto,
    metrics: ProductMetrics
): ViabilityForm {
    const lots = product.lots || []
    const firstCost = lots.find(lot => lot.unitCost > 0)?.unitCost
    const baseCost =
        metrics.hasCost && metrics.averageCost > 0
            ? metrics.averageCost
            : (firstCost ?? 0)
    const firstPrice = lots.find(lot => lot.sallerPrice > 0)?.sallerPrice
    const price =
        product.price && product.price > 0 ? product.price : (firstPrice ?? 0)
    const quantity =
        metrics.totalEntered > 0
            ? metrics.totalEntered
            : product.stock > 0
              ? product.stock
              : 1

    return {
        cost: baseCost > 0 ? String(roundMoney(baseCost)) : '',
        price: price > 0 ? String(roundMoney(price)) : '',
        quantity: String(quantity),
        taxes: '',
        freight: '',
        marketing: '',
        others: '',
    }
}

function validateForm(form: ViabilityForm): {
    payload?: ProductViabilityInput
    errors: ViabilityErrors
} {
    const errors: ViabilityErrors = {}

    const cost = parseStrictNumber(form.cost)
    if (!Number.isFinite(cost) || cost < 0) {
        errors.cost = 'Indique um custo válido (0 ou mais).'
    }

    const price = parseStrictNumber(form.price)
    if (!Number.isFinite(price) || price <= 0) {
        errors.price = 'Indique um preço maior que zero.'
    }

    const quantity = parseStrictNumber(form.quantity)
    if (
        !Number.isFinite(quantity) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
    ) {
        errors.quantity = 'Indique um número inteiro positivo.'
    }

    const parseExtra = (key: 'taxes' | 'freight' | 'marketing' | 'others') => {
        if (!form[key].trim()) return 0
        const value = parseStrictNumber(form[key])
        if (!Number.isFinite(value) || value < 0) {
            errors[key] = 'Introduza um valor válido.'
            return 0
        }
        return value
    }

    const taxes = parseExtra('taxes')
    const freight = parseExtra('freight')
    const marketing = parseExtra('marketing')
    const others = parseExtra('others')

    if (Object.keys(errors).length > 0) return { errors }

    return {
        errors,
        payload: {
            cost,
            price,
            quantity,
            taxes,
            freight,
            marketing,
            others,
        },
    }
}

function getViabilityTone(margin: number, hasPrice: boolean) {
    if (!hasPrice) {
        return {
            label: 'A calcular',
            pill: 'bg-muted text-muted-foreground ring-border',
            bar: 'bg-muted-foreground/50',
            text: 'text-muted-foreground',
            message:
                'Introduza o custo e o preço de venda para calcular a viabilidade do produto.',
        }
    }

    if (margin <= 14) {
        return {
            label: 'Margem crítica',
            pill: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
            bar: 'bg-rose-500',
            text: 'text-rose-600 dark:text-rose-400',
            message:
                'Margem muito baixa — reveja os custos ou aumente o preço de venda.',
        }
    }

    if (margin < 35) {
        return {
            label: 'Margem equilibrada',
            pill: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
            bar: 'bg-amber-500',
            text: 'text-amber-600 dark:text-amber-400',
            message: 'Margem aceitável, mas ainda com espaço para melhorar.',
        }
    }

    return {
        label: 'Margem saudável',
        pill: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        bar: 'bg-emerald-500',
        text: 'text-emerald-600 dark:text-emerald-400',
        message: 'Boa margem — o produto mostra-se viável a este preço.',
    }
}

interface ViabilityFieldProps {
    id: string
    label: string
    icon: LucideIcon
    value: string
    onChange: (value: string) => void
    error?: string
    hint?: string
    placeholder?: string
    suffix?: string
    min?: number
    step?: string
}

function ViabilityField({
    id,
    label,
    icon,
    value,
    onChange,
    error,
    hint,
    placeholder = '0,00',
    suffix = 'AOA',
    min = 0,
    step = '0.01',
}: ViabilityFieldProps) {
    return (
        <div className="space-y-1.5">
            <Label
                htmlFor={id}
                className="text-xs font-medium text-muted-foreground"
            >
                {label}
            </Label>
            <FieldInput
                id={id}
                icon={icon}
                type="number"
                inputMode={step === '1' ? 'numeric' : 'decimal'}
                min={min}
                step={step}
                placeholder={placeholder}
                suffix={suffix}
                value={value}
                onChange={event => onChange(event.target.value)}
                aria-invalid={Boolean(error)}
            />
            {error ? (
                <p className="text-[11px] font-medium text-destructive">
                    {error}
                </p>
            ) : hint ? (
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}

export function ProductViabilityModal({
    open,
    onOpenChange,
    product,
    metrics,
    onSaved,
}: ProductViabilityModalProps) {
    const { recalculateViability } = useStock()
    const [form, setForm] = useState<ViabilityForm>(() =>
        buildInitialForm(product, metrics)
    )
    const [errors, setErrors] = useState<ViabilityErrors>({})
    const [saving, setSaving] = useState(false)
    const [calculated, setCalculated] = useState(false)

    useEffect(() => {
        if (!open) return
        setForm(buildInitialForm(product, metrics))
        setErrors({})
        setCalculated(false)
    }, [open, product, metrics])

    const live = useMemo(
        () =>
            computeProductViability({
                cost: parseNumber(form.cost),
                price: parseNumber(form.price),
                quantity: parseNumber(form.quantity),
                taxes: parseNumber(form.taxes),
                freight: parseNumber(form.freight),
                marketing: parseNumber(form.marketing),
                others: parseNumber(form.others),
            }),
        [form]
    )

    const hasPrice = parseNumber(form.price) > 0
    const tone = getViabilityTone(live.margin, hasPrice)

    const currentPrice = product.price || 0
    const currentCost = metrics.hasCost ? metrics.averageCost : 0
    const currentMargin =
        currentPrice > 0 && metrics.hasCost
            ? ((currentPrice - currentCost) / currentPrice) * 100
            : null

    const updateField = (field: ViabilityFieldKey, value: string) => {
        setForm(previous => ({ ...previous, [field]: value }))
        setErrors(previous => {
            if (!previous[field]) return previous
            const next = { ...previous }
            delete next[field]
            return next
        })
        setCalculated(false)
    }

    const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const { errors: nextErrors, payload } = validateForm(form)
        setErrors(nextErrors)
        if (!payload) {
            toast.error('Corrija os campos assinalados para calcular a viabilidade.')
            return
        }
        setCalculated(true)
        toast.success('Viabilidade calculada. Nenhuma alteração foi guardada.')
    }

    const handleSave = async () => {
        if (saving) return

        const { errors: nextErrors, payload } = validateForm(form)
        setErrors(nextErrors)
        if (!payload) {
            toast.error('Corrija os campos assinalados antes de guardar.')
            return
        }

        const viability = computeProductViability(payload)
        setSaving(true)
        try {
            const result = await recalculateViability(product.id, payload)
            if (!result.success) {
                toast.error(
                    result.error || 'Não foi possível guardar a viabilidade.'
                )
                return
            }
            toast.success(
                `Guardado: preço ${formatCurrency(viability.price)}, custo unitário ${formatCurrency(viability.unitCost)} e margem ${viability.margin.toFixed(1)}%.`
            )
            onOpenChange(false)
            try {
                await onSaved?.()
            } catch {
                // A listagem volta a ser actualizada no próximo carregamento.
            }
        } finally {
            setSaving(false)
        }
    }

    return (
        <Dialog
            open={open}
            onOpenChange={nextOpen => {
                if (saving) return
                onOpenChange(nextOpen)
            }}
        >
            <DialogContent className="flex max-h-[92dvh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl sm:p-0">
                <DialogHeader className="relative shrink-0 space-y-0 border-b bg-gradient-to-br from-primary/8 via-background to-background px-4 pb-4 pt-4 text-left sm:px-6 sm:pb-5 sm:pt-6">
                    <div className="flex min-w-0 items-start gap-3 pr-8 sm:gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                            <Calculator className="size-5" />
                        </span>
                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                Stock · Viabilidade
                            </p>
                            <DialogTitle className="mt-1 text-xl font-semibold leading-tight tracking-[-0.02em] sm:text-2xl">
                                Viabilidade e margem de lucro
                            </DialogTitle>
                            <DialogDescription className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                                Calcule apenas a viabilidade sem guardar alterações, ou
                                recalcule e guarde o novo custo unitário, preço e margem de
                                lucro de{' '}
                                <span className="font-medium text-foreground">
                                    {product.name}
                                </span>
                                .
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form
                    onSubmit={handleFormSubmit}
                    className="flex min-h-0 flex-1 flex-col"
                >
                    <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
                        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                            <div className="space-y-4">
                                <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                                    <header className="mb-4">
                                        <h3 className="text-sm font-semibold tracking-tight">
                                            Dados essenciais
                                        </h3>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            Custo base, preço de venda e quantidade para
                                            ratear os custos adicionais.
                                        </p>
                                    </header>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <ViabilityField
                                            id="viability-cost"
                                            label="Custo de aquisição / produção"
                                            icon={Wallet}
                                            value={form.cost}
                                            onChange={value =>
                                                updateField('cost', value)
                                            }
                                            error={errors.cost}
                                            placeholder="0,00"
                                            suffix="AOA"
                                        />
                                        <ViabilityField
                                            id="viability-price"
                                            label="Preço de venda"
                                            icon={Tag}
                                            value={form.price}
                                            onChange={value =>
                                                updateField('price', value)
                                            }
                                            error={errors.price}
                                            placeholder="0,00"
                                            suffix="AOA"
                                        />
                                        <div className="sm:col-span-2">
                                            <ViabilityField
                                                id="viability-quantity"
                                                label="Quantidade (unidades)"
                                                icon={Receipt}
                                                value={form.quantity}
                                                onChange={value =>
                                                    updateField('quantity', value)
                                                }
                                                error={errors.quantity}
                                                hint="Usada para dividir os custos adicionais por unidade."
                                                placeholder="Ex.: 10"
                                                suffix="un."
                                                min={1}
                                                step="1"
                                            />
                                        </div>
                                    </div>
                                </section>

                                <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                                    <header className="mb-4 flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-sm font-semibold tracking-tight">
                                                Custos adicionais
                                            </h3>
                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                Opcional — valores totais rateados pela
                                                quantidade indicada.
                                            </p>
                                        </div>
                                        <span className="rounded-full border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                            Opcional
                                        </span>
                                    </header>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <ViabilityField
                                            id="viability-taxes"
                                            label="Impostos"
                                            icon={Receipt}
                                            value={form.taxes}
                                            onChange={value =>
                                                updateField('taxes', value)
                                            }
                                            error={errors.taxes}
                                        />
                                        <ViabilityField
                                            id="viability-freight"
                                            label="Frete"
                                            icon={Truck}
                                            value={form.freight}
                                            onChange={value =>
                                                updateField('freight', value)
                                            }
                                            error={errors.freight}
                                        />
                                        <ViabilityField
                                            id="viability-marketing"
                                            label="Marketing"
                                            icon={Megaphone}
                                            value={form.marketing}
                                            onChange={value =>
                                                updateField('marketing', value)
                                            }
                                            error={errors.marketing}
                                        />
                                        <ViabilityField
                                            id="viability-others"
                                            label="Outros custos"
                                            icon={CircleDollarSign}
                                            value={form.others}
                                            onChange={value =>
                                                updateField('others', value)
                                            }
                                            error={errors.others}
                                        />
                                    </div>
                                </section>
                            </div>

                            <aside className="h-fit">
                                <div className="overflow-hidden rounded-2xl border bg-card shadow-xs">
                                    <div className="flex items-center justify-between gap-3 border-b bg-muted/25 px-4 py-3.5">
                                        <div className="flex items-center gap-2">
                                            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                <Calculator className="size-4" />
                                            </span>
                                            <h3 className="text-sm font-semibold tracking-tight">
                                                Resumo da viabilidade
                                            </h3>
                                        </div>
                                        <span
                                            className={cn(
                                                'rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset',
                                                tone.pill
                                            )}
                                        >
                                            {tone.label}
                                        </span>
                                    </div>

                                    <div className="space-y-4 p-4">
                                        <div>
                                            <div className="flex items-end justify-between gap-2">
                                                <span className="text-xs text-muted-foreground">
                                                    Margem de lucro
                                                </span>
                                                <span
                                                    className={cn(
                                                        'text-2xl font-semibold leading-none tracking-tight tabular-nums',
                                                        tone.text
                                                    )}
                                                >
                                                    {hasPrice
                                                        ? `${live.margin.toFixed(1)}%`
                                                        : '—'}
                                                </span>
                                            </div>
                                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className={cn(
                                                        'h-full rounded-full transition-all duration-300',
                                                        tone.bar
                                                    )}
                                                    style={{
                                                        width: `${hasPrice ? Math.min(100, Math.max(0, live.margin)) : 0}%`,
                                                    }}
                                                />
                                            </div>
                                            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                                                {tone.message}
                                            </p>
                                        </div>

                                        <dl className="space-y-2.5 text-sm">
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Custo base
                                                </dt>
                                                <dd className="font-medium tabular-nums">
                                                    {formatCurrency(live.cost)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Custos adicionais
                                                </dt>
                                                <dd className="font-medium tabular-nums">
                                                    {formatCurrency(live.extrasTotal)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Novo custo unitário
                                                </dt>
                                                <dd className="font-medium tabular-nums">
                                                    {formatCurrency(live.unitCost)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Custo total ({live.quantity} un.)
                                                </dt>
                                                <dd className="font-medium tabular-nums">
                                                    {formatCurrency(live.totalCost)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Novo preço de venda
                                                </dt>
                                                <dd className="font-medium tabular-nums">
                                                    {formatCurrency(live.price)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3 border-t pt-2.5">
                                                <dt className="text-muted-foreground">
                                                    Lucro por unidade
                                                </dt>
                                                <dd
                                                    className={cn(
                                                        'font-semibold tabular-nums',
                                                        tone.text
                                                    )}
                                                >
                                                    {formatCurrency(live.unitProfit)}
                                                </dd>
                                            </div>
                                            <div className="flex items-center justify-between gap-3">
                                                <dt className="text-muted-foreground">
                                                    Lucro total estimado
                                                </dt>
                                                <dd
                                                    className={cn(
                                                        'font-semibold tabular-nums',
                                                        tone.text
                                                    )}
                                                >
                                                    {formatCurrency(live.totalProfit)}
                                                </dd>
                                            </div>
                                        </dl>

                                        <div className="rounded-xl bg-muted/40 p-3 ring-1 ring-inset ring-border/70">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                                Valores actuais
                                            </p>
                                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                                Preço{' '}
                                                <strong className="font-semibold text-foreground">
                                                    {formatCurrency(currentPrice)}
                                                </strong>{' '}
                                                · Custo médio{' '}
                                                <strong className="font-semibold text-foreground">
                                                    {metrics.hasCost
                                                        ? formatCurrency(currentCost)
                                                        : '—'}
                                                </strong>{' '}
                                                · Margem{' '}
                                                <strong className="font-semibold text-foreground">
                                                    {currentMargin !== null
                                                        ? `${currentMargin.toFixed(1)}%`
                                                        : '—'}
                                                </strong>
                                            </p>
                                        </div>

                                        {calculated ? (
                                            <div className="flex items-start gap-2 rounded-xl border border-primary/20 bg-primary/[0.04] px-3 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
                                                <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                                                Simulação calculada. Ainda não foi guardada
                                                nenhuma alteração.
                                            </div>
                                        ) : null}

                                        <p className="text-[11px] leading-relaxed text-muted-foreground">
                                            Ao guardar, o preço do produto e o custo
                                            unitário/preço de venda de todos os lotes são
                                            actualizados. A margem fica definida a partir
                                            desses valores.
                                        </p>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </div>

                    <div className="shrink-0 border-t bg-background px-4 py-3 sm:px-6">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => onOpenChange(false)}
                                disabled={saving}
                            >
                                Cancelar
                            </Button>
                            <div className="flex flex-col gap-2 sm:flex-row">
                                <Button
                                    type="submit"
                                    variant="outline"
                                    size="sm"
                                    disabled={saving}
                                >
                                    <Calculator className="size-4" />
                                    Apenas calcular
                                </Button>
                                <Button
                                    type="button"
                                    size="sm"
                                    onClick={handleSave}
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <RefreshCw className="size-4 animate-spin" />
                                    ) : (
                                        <Save className="size-4" />
                                    )}
                                    {saving
                                        ? 'A guardar...'
                                        : 'Recalcular e guardar'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
