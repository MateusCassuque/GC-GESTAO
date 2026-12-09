'use client'

import { useMemo } from 'react'
import {
    Bar,
    BarChart,
    Cell,
    LabelList,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import { Package } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { ChartTooltip } from './chart-tooltip'
import { truncateLabel } from './chart-utils'

interface TopProductsChartProps {
    products?: Array<{ name: string; quantity: number }>
    className?: string
}

const BAR_COLORS = [
    'var(--chart-1)',
    'var(--chart-2)',
    'var(--chart-3)',
    'var(--chart-4)',
    'var(--chart-5)',
    'var(--chart-1)',
]

export function TopProductsChart({ products = [], className }: TopProductsChartProps) {
    const series = useMemo(
        () =>
            (products ?? [])
                .filter((product) => product && product.quantity > 0)
                .slice(0, 6),
        [products]
    )

    const total = series.reduce((acc, product) => acc + product.quantity, 0)
    const chartHeight = Math.max(200, series.length * 38 + 24)

    return (
        <SectionCard
            title="Top produtos"
            description="Produtos com mais unidades vendidas"
            icon={Package}
            className={className}
            actions={
                total > 0 ? (
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                        {total.toLocaleString('pt-PT')} un.
                    </span>
                ) : null
            }
        >
            {series.length ? (
                <div style={{ height: chartHeight }} className="w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={series}
                            layout="vertical"
                            margin={{ top: 0, right: 36, left: 0, bottom: 0 }}
                            barCategoryGap={10}
                        >
                            <XAxis type="number" hide />
                            <YAxis
                                type="category"
                                dataKey="name"
                                width={104}
                                tickLine={false}
                                axisLine={false}
                                tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
                                tickFormatter={(value) => truncateLabel(String(value), 16)}
                            />
                            <Tooltip
                                cursor={{ fill: 'var(--muted)', opacity: 0.6 }}
                                content={
                                    <ChartTooltip
                                        formatter={(value) => {
                                            const percent = total
                                                ? ((Number(value) / total) * 100).toLocaleString('pt-PT', {
                                                    maximumFractionDigits: 0,
                                                })
                                                : '0'
                                            return `${Number(value).toLocaleString('pt-PT')} un. · ${percent}%`
                                        }}
                                    />
                                }
                            />
                            <Bar
                                dataKey="quantity"
                                name="Unidades"
                                radius={[0, 6, 6, 0]}
                                barSize={14}
                                animationDuration={900}
                            >
                                {series.map((entry, index) => (
                                    <Cell
                                        key={`${entry.name}-${index}`}
                                        fill={BAR_COLORS[index % BAR_COLORS.length]}
                                    />
                                ))}
                                <LabelList
                                    dataKey="quantity"
                                    position="right"
                                    offset={8}
                                    fontSize={11}
                                    fontWeight={600}
                                    fill="var(--foreground)"
                                />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="flex h-52 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <Package className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Sem vendas de produtos
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Os produtos mais vendidos aparecem aqui após as primeiras encomendas.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
