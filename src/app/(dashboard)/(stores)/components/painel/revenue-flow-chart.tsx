'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import { ChartArea, TrendingDown, TrendingUp } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { ChartTooltip } from './chart-tooltip'
import { formatCompactNumber } from './chart-utils'

export interface FinanceLinePoint {
    date: string
    entrada: number
    saida: number
    pendente?: number
}

interface RevenueFlowChartProps {
    data?: FinanceLinePoint[]
    className?: string
}

const ENTRADA_COLOR = '#10b981'
const SAIDA_COLOR = '#f43f5e'

function formatDay(value: string) {
    // A API devolve datas no formato dd/mm/aaaa
    return String(value).slice(0, 5)
}

export function RevenueFlowChart({ data = [], className }: RevenueFlowChartProps) {
    const series = useMemo(
        () =>
            (data ?? [])
                .filter((point) => point && point.date)
                .map((point) => ({
                    date: point.date,
                    entradas: Math.abs(point.entrada ?? 0),
                    saidas: Math.abs(point.saida ?? 0),
                })),
        [data]
    )

    const totals = useMemo(
        () => ({
            entradas: series.reduce((acc, point) => acc + point.entradas, 0),
            saidas: series.reduce((acc, point) => acc + point.saidas, 0),
        }),
        [series]
    )

    const resultado = totals.entradas - totals.saidas
    const positive = resultado >= 0
    const hasData = series.length > 0 && (totals.entradas > 0 || totals.saidas > 0)

    return (
        <SectionCard
            title="Fluxo de caixa"
            description="Entradas e saídas dos últimos 7 dias"
            icon={ChartArea}
            className={className}
            bodyClassName="space-y-4"
            actions={
                <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full" style={{ backgroundColor: ENTRADA_COLOR }} />
                        Entradas
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full" style={{ backgroundColor: SAIDA_COLOR }} />
                        Saídas
                    </span>
                </div>
            }
        >
            <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border bg-muted/30 px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Entradas
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(totals.entradas)}
                    </p>
                </div>
                <div className="rounded-xl border bg-muted/30 px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Saídas
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold tabular-nums text-rose-600 dark:text-rose-400">
                        {formatCurrency(totals.saidas)}
                    </p>
                </div>
                <div className="rounded-xl border bg-muted/30 px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Resultado
                    </p>
                    <p
                        className={cn(
                            'mt-1 flex items-center gap-1 truncate text-sm font-semibold tabular-nums',
                            positive
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-rose-600 dark:text-rose-400'
                        )}
                    >
                        {positive ? (
                            <TrendingUp className="size-3.5 shrink-0" />
                        ) : (
                            <TrendingDown className="size-3.5 shrink-0" />
                        )}
                        {formatCurrency(resultado)}
                    </p>
                </div>
            </div>

            {hasData ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="h-60 w-full"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="flow-entradas" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={ENTRADA_COLOR} stopOpacity={0.32} />
                                    <stop offset="95%" stopColor={ENTRADA_COLOR} stopOpacity={0.02} />
                                </linearGradient>
                                <linearGradient id="flow-saidas" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={SAIDA_COLOR} stopOpacity={0.28} />
                                    <stop offset="95%" stopColor={SAIDA_COLOR} stopOpacity={0.02} />
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="4 4"
                                vertical={false}
                                stroke="var(--border)"
                            />
                            <XAxis
                                dataKey="date"
                                tickFormatter={formatDay}
                                tickLine={false}
                                axisLine={false}
                                tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
                                minTickGap={12}
                            />
                            <YAxis
                                tickFormatter={(value) => formatCompactNumber(Number(value) || 0)}
                                tickLine={false}
                                axisLine={false}
                                width={48}
                                tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }}
                            />
                            <Tooltip
                                cursor={{ stroke: 'var(--border)', strokeWidth: 1 }}
                                content={
                                    <ChartTooltip
                                        formatter={(value) => formatCurrency(Number(value) || 0)}
                                    />
                                }
                            />
                            <Area
                                type="monotone"
                                dataKey="entradas"
                                name="Entradas"
                                stroke={ENTRADA_COLOR}
                                strokeWidth={2.5}
                                fill="url(#flow-entradas)"
                                activeDot={{ r: 4, strokeWidth: 0 }}
                                animationDuration={900}
                            />
                            <Area
                                type="monotone"
                                dataKey="saidas"
                                name="Saídas"
                                stroke={SAIDA_COLOR}
                                strokeWidth={2.5}
                                fill="url(#flow-saidas)"
                                activeDot={{ r: 4, strokeWidth: 0 }}
                                animationDuration={900}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>
            ) : (
                <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-xl border border-dashed text-center">
                    <ChartArea className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                        Sem movimentos nos últimos 7 dias
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground/70">
                        As entradas e saídas de caixa aparecem aqui assim que houver registos.
                    </p>
                </div>
            )}
        </SectionCard>
    )
}
