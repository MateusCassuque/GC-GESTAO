'use client'

import { motion } from 'framer-motion'
import {
    AlertTriangle,
    Bike,
    Boxes,
    CircleDollarSign,
    PackageSearch,
} from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

export interface StockSummary {
    totalProducts?: number
    lowStockProducts?: number
    totalStock?: number
    deliveryStock?: number
    activeDeliverys?: number
    receitas?: number
    lucros?: number
    totalSalles?: number
    totalSallesValue?: number
}

interface StockHealthProps {
    stock?: StockSummary
    className?: string
}

function MiniStat({
    icon: Icon,
    label,
    value,
}: {
    icon: typeof Boxes
    label: string
    value: string
}) {
    return (
        <div className="rounded-xl border bg-muted/30 px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-muted-foreground">
                <Icon className="size-3.5" />
                <p className="truncate text-[10px] font-semibold uppercase tracking-wide">
                    {label}
                </p>
            </div>
            <p className="mt-1 truncate text-sm font-semibold tabular-nums">{value}</p>
        </div>
    )
}

export function StockHealth({ stock, className }: StockHealthProps) {
    const totalProducts = stock?.totalProducts ?? 0
    const lowStock = stock?.lowStockProducts ?? 0
    const hasStock = totalProducts > 0
    const lowStockPercent = totalProducts > 0 ? (lowStock / totalProducts) * 100 : 0

    return (
        <SectionCard
            title="Saúde do stock"
            description="Inventário, valor e reposição"
            icon={PackageSearch}
            className={className}
            bodyClassName="space-y-4"
        >
            {hasStock ? (
                <>
                    <div className="grid grid-cols-2 gap-2.5">
                        <MiniStat
                            icon={Boxes}
                            label="Produtos"
                            value={totalProducts.toLocaleString('pt-PT')}
                        />
                        <MiniStat
                            icon={PackageSearch}
                            label="Unidades"
                            value={(stock?.totalStock ?? 0).toLocaleString('pt-PT')}
                        />
                        <MiniStat
                            icon={CircleDollarSign}
                            label="Valor em stock"
                            value={formatCurrency(stock?.receitas ?? 0)}
                        />
                        <MiniStat
                            icon={Bike}
                            label="Em consignação"
                            value={(stock?.deliveryStock ?? 0).toLocaleString('pt-PT')}
                        />
                    </div>

                    <div
                        className={cn(
                            'rounded-xl border p-3',
                            lowStock > 0
                                ? 'border-amber-500/25 bg-amber-500/5'
                                : 'border-emerald-500/25 bg-emerald-500/5'
                        )}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1.5 text-xs font-semibold">
                                <AlertTriangle
                                    className={cn(
                                        'size-3.5',
                                        lowStock > 0
                                            ? 'text-amber-600 dark:text-amber-400'
                                            : 'text-emerald-600 dark:text-emerald-400'
                                    )}
                                />
                                Stock crítico
                            </span>
                            <span
                                className={cn(
                                    'text-sm font-semibold tabular-nums',
                                    lowStock > 0
                                        ? 'text-amber-600 dark:text-amber-400'
                                        : 'text-emerald-600 dark:text-emerald-400'
                                )}
                            >
                                {lowStock}
                            </span>
                        </div>

                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-background/70">
                            <motion.div
                                className={cn(
                                    'h-full rounded-full',
                                    lowStock > 0 ? 'bg-amber-500' : 'bg-emerald-500'
                                )}
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(100, lowStockPercent)}%` }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            />
                        </div>

                        <p className="mt-2 text-[11px] text-muted-foreground">
                            {lowStock > 0
                                ? `${lowStock} de ${totalProducts} produtos precisam de reposição.`
                                : 'Todos os produtos têm stock acima do limite mínimo.'}
                        </p>
                    </div>
                </>
            ) : (
                <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <PackageSearch className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Sem produtos no inventário
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Adicione produtos para acompanhar o stock e a reposição.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
