'use client'

import {
    Activity,
    AlertTriangle,
    Boxes,
    PackageCheck,
    ShieldCheck,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionCard } from '@/components/layout/SectionCard'
import { cn } from '@/lib/utils'
import { stockTone } from '../../components/product-utils'
import type { ProductMetrics } from './product-metrics'
import type { IProduto } from '@/types'

interface ProductHealthProps {
    product: IProduto
    metrics: ProductMetrics
}

export function ProductHealth({ product, metrics }: ProductHealthProps) {
    const tone = stockTone(product.stock, product.slowStock, product.middleStock)
    const reference = Math.max(
        product.middleStock > 0 ? product.middleStock * 2 : 0,
        product.stock,
        product.slowStock,
        1
    )
    const percentage = Math.min(100, Math.max(0, (product.stock / reference) * 100))
    const activeLots = (product.lots || []).filter(lot => lot.quantity > 0).length

    const rows = [
        {
            label: 'Limite de stock baixo',
            value: `${product.slowStock} un.`,
            icon: AlertTriangle,
        },
        {
            label: 'Nível de stock médio',
            value: `${product.middleStock} un.`,
            icon: Activity,
        },
        {
            label: 'Lotes com stock',
            value: `${activeLots} de ${metrics.lotsCount}`,
            icon: Boxes,
        },
        {
            label: 'Unidades com entregadores',
            value: `${metrics.deliveryUnits} un.`,
            icon: PackageCheck,
        },
    ]

    return (
        <SectionCard
            title="Saúde do stock"
            description="Comparação com os limites definidos"
            icon={ShieldCheck}
        >
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Estado actual
                    </p>
                    <p className="mt-1 text-3xl font-semibold leading-none tracking-tight tabular-nums">
                        {product.stock}
                        <span className="ml-1 text-sm font-medium text-muted-foreground">
                            un.
                        </span>
                    </p>
                </div>
                <span
                    className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset',
                        tone.badge
                    )}
                >
                    <span className={cn('size-1.5 rounded-full', tone.dot)} />
                    {tone.label}
                </span>
            </div>

            <div className="mt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <motion.div
                        key={`${product.id}-${percentage}`}
                        className={cn('h-full rounded-full', tone.bar)}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    />
                </div>
                <div className="mt-2 flex items-start justify-between gap-3">
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                        {tone.description}
                    </p>
                    <span className="shrink-0 text-[11px] font-medium tabular-nums text-muted-foreground">
                        {Math.round(percentage)}% da referência
                    </span>
                </div>
            </div>

            <dl className="mt-4 divide-y border-t">
                {rows.map(row => {
                    const Icon = row.icon
                    return (
                        <div
                            key={row.label}
                            className="flex items-center justify-between gap-3 py-2.5"
                        >
                            <dt className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Icon className="size-3.5" />
                                {row.label}
                            </dt>
                            <dd className="text-xs font-medium tabular-nums">
                                {row.value}
                            </dd>
                        </div>
                    )
                })}
            </dl>
        </SectionCard>
    )
}
