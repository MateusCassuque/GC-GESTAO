'use client'

import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import {
    Boxes,
    CalendarDays,
    Check,
    Copy,
    Eye,
    EyeOff,
    FileSpreadsheet,
    Layers,
    Palette,
    Ruler,
    Shirt,
    Tags,
    type LucideIcon,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn, formatCurrency, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'
import { parseVariants } from '../../components/product-utils'
import type { ProductMetrics } from './product-metrics'

interface ProductDetailsProps {
    product: IProduto
    lotsCount: number
    metrics: ProductMetrics
}

function DetailRow({
    icon: Icon,
    label,
    children,
}: {
    icon: LucideIcon
    label: string
    children: React.ReactNode
}) {
    return (
        <div className="flex items-start justify-between gap-3 py-2.5">
            <dt className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
                <Icon className="size-3.5 shrink-0" />
                <span className="truncate">{label}</span>
            </dt>
            <dd className="max-w-[60%] break-words text-right text-xs font-medium">
                {children}
            </dd>
        </div>
    )
}

export function ProductDetails({
    product,
    lotsCount,
    metrics,
}: ProductDetailsProps) {
    const updatedAt = product.updatedAt || product.createdAt
    const price = product.price || 0
    const hasCost = metrics.hasCost
    const margin =
        hasCost && price > 0
            ? ((price - metrics.averageCost) / price) * 100
            : null
    const marginTone =
        margin === null
            ? 'text-muted-foreground'
            : margin <= 14
              ? 'text-rose-600 dark:text-rose-400'
              : margin < 35
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-emerald-600 dark:text-emerald-400'
    const [copied, setCopied] = useState(false)
    const copyTimer = useRef<number | null>(null)

    useEffect(() => {
        setCopied(false)
    }, [product.id])

    useEffect(
        () => () => {
            if (copyTimer.current) window.clearTimeout(copyTimer.current)
        },
        []
    )

    const handleCopyId = async () => {
        try {
            await navigator.clipboard.writeText(product.id)
            setCopied(true)
            toast.success('Referência copiada')
            if (copyTimer.current) window.clearTimeout(copyTimer.current)
            copyTimer.current = window.setTimeout(() => setCopied(false), 1800)
        } catch {
            toast.error('Não foi possível copiar a referência')
        }
    }

    const variantTags = Array.from(
        new Set(
            (product.lots || []).flatMap(lot =>
                parseVariants((lot as { variante?: unknown }).variante)
            )
        )
    )

    const customVariants = variantTags.filter(variant => {
        const key = variant.split(':')[0]?.trim().toLowerCase()
        return key !== 'tipo' && key !== 'tamanho' && key !== 'cor'
    })

    const attributes = [
        product.type
            ? { icon: Shirt, label: 'Tipo', value: product.type }
            : null,
        product.size
            ? { icon: Ruler, label: 'Tamanho', value: product.size }
            : null,
        product.color
            ? { icon: Palette, label: 'Cor', value: product.color }
            : null,
    ].filter(Boolean) as { icon: LucideIcon; label: string; value: string }[]

    return (
        <SectionCard
            title="Ficha do produto"
            description="Identificação e dados registados"
            icon={FileSpreadsheet}
        >
            <dl className="divide-y">
                <DetailRow
                    icon={product.isActive ? Eye : EyeOff}
                    label="Na loja"
                >
                    <span
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset',
                            product.isActive
                                ? 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400'
                                : 'bg-muted text-muted-foreground ring-border'
                        )}
                    >
                        <span
                            className={cn(
                                'size-1.5 rounded-full',
                                product.isActive
                                    ? 'bg-emerald-500'
                                    : 'bg-muted-foreground/60'
                            )}
                        />
                        {product.isActive ? 'Publicado' : 'Oculto'}
                    </span>
                </DetailRow>
                <DetailRow icon={Tags} label="Categoria">
                    {product.category?.name || 'Sem categoria'}
                </DetailRow>
                <DetailRow icon={FileSpreadsheet} label="Referência">
                    <span className="inline-flex items-center gap-1.5">
                        <span
                            className="font-mono text-[11px] tabular-nums"
                            title={product.id}
                        >
                            #{product.id.slice(0, 12)}
                        </span>
                        <button
                            type="button"
                            onClick={handleCopyId}
                            className="inline-flex size-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            aria-label="Copiar referência do produto"
                            title="Copiar referência do produto"
                        >
                            {copied ? (
                                <Check className="size-3 text-emerald-500" />
                            ) : (
                                <Copy className="size-3" />
                            )}
                        </button>
                    </span>
                </DetailRow>
                <DetailRow icon={Boxes} label="Lotes">
                    {lotsCount} {lotsCount === 1 ? 'lote' : 'lotes'}
                </DetailRow>
                <DetailRow icon={CalendarDays} label="Criado em">
                    {formatDateNotTime(product.createdAt)}
                </DetailRow>
                <DetailRow icon={CalendarDays} label="Actualizado em">
                    {formatDateNotTime(updatedAt)}
                </DetailRow>
            </dl>

            {attributes.length > 0 ? (
                <div className="mt-4 border-t pt-4">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Atributos
                    </p>
                    <div className="grid grid-cols-1 gap-2 min-[360px]:grid-cols-2">
                        {attributes.map(attribute => {
                            const Icon = attribute.icon
                            return (
                                <div
                                    key={attribute.label}
                                    className="rounded-xl bg-muted/30 px-3 py-2 ring-1 ring-inset ring-border/60"
                                >
                                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                        <Icon className="size-3" />
                                        {attribute.label}
                                    </p>
                                    <p className="mt-1 truncate text-xs font-medium">
                                        {attribute.value}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            ) : null}

            {customVariants.length > 0 ? (
                <div className="mt-4 border-t pt-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        <Layers className="size-3" />
                        Variantes dos lotes
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                        {customVariants.map(variant => (
                            <span
                                key={variant}
                                className="rounded-full border bg-background px-2.5 py-1 text-[11px] text-muted-foreground"
                            >
                                {variant}
                            </span>
                        ))}
                    </div>
                </div>
            ) : null}

            <div className="mt-4 grid gap-2 min-[360px]:grid-cols-3">
                <div className="rounded-xl bg-muted/30 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Preço de venda
                    </p>
                    <p className="mt-1 text-sm font-semibold tabular-nums">
                        {formatCurrency(price)}
                    </p>
                </div>
                <div className="rounded-xl bg-muted/30 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Custo unitário
                    </p>
                    <p className="mt-1 text-sm font-semibold tabular-nums">
                        {hasCost ? formatCurrency(metrics.averageCost) : '—'}
                    </p>
                </div>
                <div className="rounded-xl bg-muted/30 px-3 py-2.5 ring-1 ring-inset ring-border/60">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Margem de lucro
                    </p>
                    <p
                        className={cn(
                            'mt-1 text-sm font-semibold tabular-nums',
                            marginTone
                        )}
                    >
                        {margin !== null ? `${margin.toFixed(1)}%` : '—'}
                    </p>
                </div>
            </div>
        </SectionCard>
    )
}
