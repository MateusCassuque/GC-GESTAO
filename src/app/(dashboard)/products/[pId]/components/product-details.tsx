'use client'

import {
    Boxes,
    CalendarDays,
    FileSpreadsheet,
    Layers,
    Palette,
    Ruler,
    Shirt,
    Tags,
    type LucideIcon,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency, formatDateNotTime } from '@/lib/utils'
import type { IProduto } from '@/types'
import { parseVariants } from '../../components/product-utils'

interface ProductDetailsProps {
    product: IProduto
    lotsCount: number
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

export function ProductDetails({ product, lotsCount }: ProductDetailsProps) {
    const updatedAt = product.updatedAt || product.createdAt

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
                <DetailRow icon={Tags} label="Categoria">
                    {product.category?.name || 'Sem categoria'}
                </DetailRow>
                <DetailRow icon={FileSpreadsheet} label="Referência">
                    <span className="font-mono text-[11px]" title={product.id}>
                        #{product.id}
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
                    <div className="grid grid-cols-2 gap-2">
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

            <div className="mt-4 rounded-xl bg-muted/30 px-3.5 py-3 ring-1 ring-inset ring-border/60">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Preço de venda actual
                </p>
                <p className="mt-1 text-lg font-semibold tabular-nums">
                    {formatCurrency(product.price || 0)}
                </p>
            </div>
        </SectionCard>
    )
}
