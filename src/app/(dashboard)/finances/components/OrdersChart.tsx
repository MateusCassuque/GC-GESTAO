"use client"

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts"
import { motion } from 'framer-motion'
import { useFinance } from "@/store"
import { useEffect, useState } from "react"
import { formatCurrency } from "@/lib/utils"
import { SectionCard } from "@/components/layout/SectionCard"

export const COLORS = ["#0088FE", "#00C49F", "#ef4444", '#16a34a']

interface Props {
    data: { category: string; value: number }[]
}

export function OrdersChart() {
    const { KPI } = useFinance()
    const [data, setData] = useState<{ name: string, value: number }[]>([])


    useEffect(() => {
        if (KPI) {
            const ar = [
                { name: 'Receitas', value: KPI?.balance },
                { name: 'Entradas', value: KPI?.totalEntradas },
                { name: 'Despesas', value: KPI?.expensesChart?.reduce((acc, d) => acc + d.value, 0) },
                { name: 'Lucros', value: KPI?.revenue.value },

            ]

            setData(ar)
        }
    }, [KPI])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <SectionCard
                title="Visão Geral"
                description="Receitas, entradas, despesas e lucro"
                bodyClassName="flex h-80 flex-col justify-center"
            >
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={true}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ value, percent }) => `${formatCurrency(value)} ${(percent * 100).toFixed(0)}%`}
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </SectionCard>
        </motion.div>
    )
}
