'use client'

import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts"
import { motion } from "framer-motion"
import { useMemo } from "react"

export function ChartLine({ chartData }: {
    chartData: {
        labels: string[]
        datasets: {
            name: string
            data: number[]
            stroke: string
            fill: string
        }[]
    }
}) {

    const data = useMemo(() => {
        return chartData.labels.map((dia, i) => ({
            dia,
            Pagamento: chartData.datasets[0].data[i],
        }))
    }, [chartData])

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl text-primary shadow flex flex-col justify-center border  bg-cyan-700/5 p-4 mx-auto my-10"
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

                    {chartData.datasets.map(ds => (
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