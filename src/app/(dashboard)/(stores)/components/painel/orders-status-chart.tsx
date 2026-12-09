'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ChartPie, ListChecks } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { ChartTooltip } from './chart-tooltip'
import { orderStatusMeta } from './chart-utils'

interface OrdersStatusChartProps {
    data?: Array<{ status: string; _count: number }>
    className?: string
}

export function OrdersStatusChart({ data = [], className }: OrdersStatusChartProps) {
    const { series, total } = useMemo(() => {
        const rows = (data ?? [])
            .filter((item) => item && item._count > 0)
            .map((item) => {
                const meta = orderStatusMeta(item.status)
                return {
                    status: item.status,
                    label: meta.label,
                    color: meta.color,
                    value: item._count,
                }
            })
            .sort((a, b) => b.value - a.value)

        return {
            series: rows,
            total: rows.reduce((acc, row) => acc + row.value, 0),
        }
    }, [data])

    return (
        <SectionCard
            title="Pedidos por estado"
            description="Distribuição actual do funil"
            icon={ChartPie}
            className={className}
            bodyClassName="space-y-2"
            actions={
                total > 0 ? (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                        {total.toLocaleString('pt-PT')} no total
                    </span>
                ) : null
            }
        >
            {series.length ? (
                <>
                    <div className="relative mx-auto h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                                <Tooltip
                                    content={
                                        <ChartTooltip
                                            formatter={(value) =>
                                                `${(Number(value) || 0).toLocaleString('pt-PT')} pedido${Number(value) === 1 ? '' : 's'}`
                                            }
                                        />
                                    }
                                />
                                <Pie
                                    data={series}
                                    dataKey="value"
                                    nameKey="label"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={58}
                                    outerRadius={82}
                                    paddingAngle={3}
                                    cornerRadius={6}
                                    stroke="none"
                                    animationDuration={900}
                                >
                                    {series.map((entry) => (
                                        <Cell key={entry.status} fill={entry.color} />
                                    ))}
                                </Pie>
                            </RechartsPieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-2xl font-semibold leading-none tabular-nums">
                                {total.toLocaleString('pt-PT')}
                            </span>
                            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                pedidos
                            </span>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        {series.map((entry, index) => {
                            const percent = total ? (entry.value / total) * 100 : 0
                            return (
                                <motion.div
                                    key={entry.status}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.35, delay: index * 0.04 }}
                                    className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1.5 text-xs hover:bg-muted/50"
                                >
                                    <span className="flex min-w-0 items-center gap-2">
                                        <span
                                            className="size-2 shrink-0 rounded-full"
                                            style={{ backgroundColor: entry.color }}
                                        />
                                        <span className="truncate text-muted-foreground">
                                            {entry.label}
                                        </span>
                                    </span>

                                    <span className="flex shrink-0 items-center gap-2">
                                        <span className="text-[11px] tabular-nums text-muted-foreground/70">
                                            {percent.toLocaleString('pt-PT', { maximumFractionDigits: 0 })}%
                                        </span>
                                        <span className="min-w-6 text-right font-semibold tabular-nums">
                                            {entry.value}
                                        </span>
                                    </span>
                                </motion.div>
                            )
                        })}
                    </div>
                </>
            ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <ListChecks className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Ainda não há pedidos
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        Quando as encomendas forem registadas, o funil aparece aqui.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
