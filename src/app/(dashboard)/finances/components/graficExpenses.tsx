'use client'

import { useMemo } from 'react'
import { useFinance } from '@/store'
import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency } from '@/lib/utils'

export default function ExpensesGrafic() {
    const { KPI } = useFinance()

    const grouped = useMemo(() => {
        const map = new Map<string, { category: string; total: number }>()

        for (const item of KPI?.expensesChart || []) {
            const category = item.category || 'Outros'
            const current = map.get(category)
            const value = Math.abs(Number(item.value) || 0)

            if (current) {
                current.total += value
            } else {
                map.set(category, { category, total: value })
            }
        }

        return Array.from(map.values())
    }, [KPI?.expensesChart])

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
            <SectionCard
                title="Despesas por categoria"
                description="Total gasto em cada categoria"
                icon={BarChart3}
                bodyClassName="flex h-80 flex-col justify-center"
            >
                {grouped.length === 0 ? (
                    <div className="flex flex-col items-center justify-center gap-1.5 py-8 text-center">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <BarChart3 className="size-5" />
                        </span>
                        <p className="text-sm font-medium">Sem despesas para apresentar</p>
                        <p className="text-xs text-muted-foreground">
                            Registe despesas para acompanhar a distribuição por categoria.
                        </p>
                    </div>
                ) : (
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={grouped} margin={{ top: 6, right: 8, left: -12, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--border)" />
                            <XAxis
                                dataKey="category"
                                tick={{ fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                tick={{ fontSize: 11 }}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(value) => Number(value).toLocaleString('pt-PT')}
                            />
                            <Tooltip
                                formatter={(value) => formatCurrency(Number(value))}
                                cursor={{ fill: 'var(--muted)', opacity: 0.35 }}
                                contentStyle={{
                                    backgroundColor: 'var(--card)',
                                    borderColor: 'var(--border)',
                                    borderRadius: 12,
                                    fontSize: 12,
                                }}
                            />
                            <Bar
                                dataKey="total"
                                fill="currentColor"
                                className="text-primary"
                                radius={[8, 8, 0, 0]}
                                barSize={44}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </SectionCard>
        </motion.div>
    )
}
