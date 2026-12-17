'use client'

import {
    Boxes,
    CircleDollarSign,
    TrendingUp,
    Wallet,
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { IProduto } from '@/types'
import { PartnerStat } from '../../../parceiros/[parceiroId]/components/partner-stats'
import type { ProductMetrics } from './product-metrics'

interface ProductStatsProps {
    product: IProduto
    metrics: ProductMetrics
}

/** Indicadores principais do produto, calculados apenas com dados reais. */
export function ProductStats({ product, metrics }: ProductStatsProps) {
    const hasStockReference = product.middleStock > 0
    const stockProgress = hasStockReference
        ? Math.min(100, Math.max(0, (product.stock / product.middleStock) * 100))
        : undefined

    return (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <PartnerStat
                label="Stock actual"
                value={product.stock}
                icon={Boxes}
                accent="sky"
                hint={`Mínimo ${product.slowStock} · Médio ${product.middleStock}`}
                progress={stockProgress}
                progressLabel={
                    hasStockReference
                        ? `Referência de stock médio: ${product.middleStock} un.`
                        : undefined
                }
                delay={0.04}
            />

            <PartnerStat
                label="Valor em stock"
                value={metrics.stockValue}
                format={formatCurrency}
                icon={CircleDollarSign}
                accent="emerald"
                hint={`${formatCurrency(product.price || 0)} × ${product.stock} un.`}
                delay={0.08}
            />

            <PartnerStat
                label="Custo médio"
                value={metrics.hasCost ? metrics.averageCost : 0}
                format={formatCurrency}
                icon={Wallet}
                accent="violet"
                hint={
                    metrics.hasCost
                        ? `Inventário: ${formatCurrency(metrics.inventoryCost)}`
                        : 'Sem custos de lote registados'
                }
                delay={0.12}
            />

            <PartnerStat
                label="Unidades vendidas"
                value={metrics.totalSold}
                icon={TrendingUp}
                accent="amber"
                hint={
                    metrics.totalSold > 0
                        ? `${formatCurrency(metrics.soldValue)} a preço actual`
                        : 'Sem vendas registadas em lotes'
                }
                delay={0.16}
            />
        </div>
    )
}
