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

const COLORS = ['#0088FE', '#00C49F', '#FF8042', '#AA336A']


export function FinanceContasChart() {
    const { KPI, contas } = useFinance()
    const [data, setData] = useState<{ name: string, value: number }[]>([])

    useEffect(() => {
        if (KPI?.caixa && contas) {
            const cx = [{ name: 'caixa', value: KPI?.caixa || 0 }]

            const dataAcount = contas.map(fc => {
                return { name: fc.bankName || '', value: parseFloat(fc.balance.toString()) }
            })
            
            const dt = cx.concat(dataAcount)
            setData(dt)
        }
    }, [contas, KPI])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
        >
            <SectionCard
                title="Saldo das Contas"
                description="Distribuição do capital por conta e caixa"
                bodyClassName="flex flex-col justify-center"
            >
                {data.length ?
                    <ResponsiveContainer width="100%" height={350} key={'contas-42'}>
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="40%"
                                labelLine={true}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                                label={({ value, percent }) => `${formatCurrency(value)} - ${(percent * 100).toFixed(0)}%`}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`conta-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                    : null
                }
            </SectionCard>
        </motion.div>
    )
}
