'use client'

import { useFinance, useStore } from "@/store"
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts"
import { LogoLoading } from "../layout"
import { useEffect } from "react"
import { motion } from "framer-motion"

export function DashboardChartPremium({ storeId }: { storeId?: string }) {
    const { chart, getGrafic } = useFinance()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) {
            getGrafic(currentStore.id)
        } else if (storeId) getGrafic(storeId)
    }, [currentStore?.id])


    const data = chart?.labels.map((dia, i) => ({
        dia,
        Entradas: chart?.datasets[0].data[i],
        Saidas: chart?.datasets[1].data[i],
        Lucro: chart?.datasets[2].data[i]
    }))

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl shadow flex flex-col justify-center border  bg-cyan-700/5 p-4 mx-auto my-10"
        >
            <ResponsiveContainer width="100%" height={350}>
                <LineChart data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}>
                    <XAxis dataKey="dia" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <CartesianGrid strokeDasharray="3 5" />

                    {chart?.datasets.map(ds => (
                        <Line
                            key={ds.name}
                            type="monotoneY"
                            dataKey={ds.name}
                            stroke={ds.stroke}
                            fill={ds.fill}
                            strokeWidth={1}
                            dot={{ r: 3 }}
                            activeDot={{ r: 6 }}
                        />
                    ))}
                </LineChart>
            </ResponsiveContainer>
        </motion.div>
    )
}