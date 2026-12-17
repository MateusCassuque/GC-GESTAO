'use client'

import { useFinance, useStore } from "@/store"
import {
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"
import { useEffect } from "react"
import { motion } from "framer-motion"
import { LineChart as LineChartIcon } from "lucide-react"
import { SectionCard } from "@/components/layout/SectionCard"
import { formatCurrency } from "@/lib/utils"

export function DashboardChartPremium({ storeId }: { storeId?: string }) {
    const { chart, getGrafic } = useFinance()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) {
            getGrafic(currentStore.id)
        } else if (storeId) {
            getGrafic(storeId)
        }
    }, [currentStore?.id, storeId, getGrafic])

    const labels = chart?.labels ?? []
    const datasets = (chart?.datasets ?? []).filter((dataset) => (dataset.data ?? []).length > 0)

    const data = labels.map((dia, index) => {
        const row: Record<string, string | number> = { dia }
        datasets.forEach((dataset) => {
            row[dataset.name] = Number(dataset.data?.[index]) || 0
        })
        return row
    })

    const hasValues = datasets.some((dataset) =>
        (dataset.data ?? []).some((value) => Number(value) !== 0)
    )

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
            <SectionCard
                title="Entradas · Saídas · Lucro"
                description="Evolução financeira dos últimos dias"
                icon={LineChartIcon}
                bodyClassName="flex flex-col justify-center"
            >
                {!chart ? (
                    <div className="h-[350px] animate-pulse rounded-xl bg-muted/40" />
                ) : data.length === 0 || !hasValues ? (
                    <div className="flex h-[350px] flex-col items-center justify-center gap-1.5 text-center">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <LineChartIcon className="size-5" />
                        </span>
                        <p className="text-sm font-medium">Sem movimentos para o gráfico</p>
                        <p className="text-xs text-muted-foreground">
                            Os últimos dias ainda não têm entradas, saídas ou lucro registados.
                        </p>
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height={350}>
                        <LineChart
                            data={data}
                            margin={{
                                top: 5,
                                right: 24,
                                left: 4,
                                bottom: 5,
                            }}
                        >
                            <XAxis dataKey="dia" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                            <YAxis
                                tick={{ fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => Number(value).toLocaleString('pt-PT')}
                            />
                            <Tooltip
                                formatter={(value) => formatCurrency(Number(value))}
                                contentStyle={{
                                    backgroundColor: 'var(--card)',
                                    borderColor: 'var(--border)',
                                    borderRadius: 12,
                                    fontSize: 12,
                                }}
                                labelStyle={{ color: 'var(--muted-foreground)' }}
                            />
                            <Legend wrapperStyle={{ fontSize: 12 }} />
                            <CartesianGrid strokeDasharray="3 5" stroke="var(--border)" vertical={false} />

                            {datasets.map((dataset) => (
                                <Line
                                    key={dataset.name}
                                    type="monotone"
                                    dataKey={dataset.name}
                                    stroke={dataset.stroke}
                                    fill={dataset.fill}
                                    strokeWidth={2}
                                    dot={{ r: 3 }}
                                    activeDot={{ r: 6 }}
                                />
                            ))}
                        </LineChart>
                    </ResponsiveContainer>
                )}
            </SectionCard>
        </motion.div>
    )
}
