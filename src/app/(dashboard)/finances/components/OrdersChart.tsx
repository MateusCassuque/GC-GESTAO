"use client"

import { useMemo } from "react"
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { ChartPie } from "lucide-react"
import { useFinance } from "@/store"
import { formatCurrency } from "@/lib/utils"
import { SectionCard } from "@/components/layout/SectionCard"

export const COLORS = ["#0088FE", "#00C49F", "#ef4444", "#16a34a"]

export function OrdersChart() {
    const { KPI } = useFinance()

    const data = useMemo(() => {
        if (!KPI) return []

        const despesas = (KPI.expensesChart || []).reduce(
            (acc, item) => acc + Math.abs(Number(item.value) || 0),
            0
        )

        return [
            { name: 'Receitas', value: Number(KPI.balance) || 0 },
            { name: 'Entradas', value: Number(KPI.totalEntradas) || 0 },
            { name: 'Despesas', value: despesas },
            { name: 'Lucros', value: Math.max(0, Number(KPI.revenue?.value) || 0) },
        ].filter((item) => item.value > 0)
    }, [KPI])

    return (
        <SectionCard
            title="Visão geral"
            description="Receitas, entradas, despesas e lucro"
            icon={ChartPie}
            bodyClassName="flex h-80 flex-col justify-center"
        >
            {data.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1.5 py-8 text-center">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                        <ChartPie className="size-5" />
                    </span>
                    <p className="text-sm font-medium">Sem dados para o gráfico</p>
                    <p className="text-xs text-muted-foreground">
                        Ainda não existem movimentos financeiros suficientes.
                    </p>
                </div>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="48%"
                            innerRadius={52}
                            outerRadius={92}
                            paddingAngle={2}
                            dataKey="value"
                            nameKey="name"
                            labelLine={false}
                            label={({ name, percent }) =>
                                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                            }
                        >
                            {data.map((entry, index) => (
                                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            formatter={(value) => formatCurrency(Number(value))}
                            contentStyle={{
                                backgroundColor: 'var(--card)',
                                borderColor: 'var(--border)',
                                borderRadius: 12,
                                fontSize: 12,
                            }}
                        />
                        <Legend verticalAlign="bottom" height={28} wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </SectionCard>
    )
}
