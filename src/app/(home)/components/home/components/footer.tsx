"use client"

import { useEffect, useState } from "react"
import {
    LineChart,
    Line,
    XAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts"

type DataPoint = {
    name: string
    revenue: number
}

export default function RealtimeChart() {
    const [data, setData] = useState<DataPoint[]>([
        { name: "Jan", revenue: 400000 },
        { name: "Feb", revenue: 600000 },
        { name: "Mar", revenue: 800000 },
        { name: "Apr", revenue: 900000 },
        { name: "May", revenue: 1100000 }
    ])

    // simular crescimento em tempo real
    useEffect(() => {
        const interval = setInterval(() => {
            setData(prev => {
                const last = prev[prev.length - 1]

                const newValue =
                    last.revenue + Math.floor(Math.random() * 50000)

                const newPoint = {
                    name: new Date().toLocaleTimeString(),
                    revenue: newValue
                }

                return [...prev.slice(1), newPoint]
            })
        }, 2500)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="w-full h-[250px]">
            <ResponsiveContainer>
                <LineChart data={data}>

                    <XAxis dataKey="name" hide />

                    <Tooltip
                        contentStyle={{
                            background: "rgba(0,0,0,0.8)",
                            border: "none",
                            borderRadius: "8px"
                        }}
                    />

                    <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="currentColor"
                        strokeWidth={3}
                        dot={false}
                        isAnimationActive
                    />

                </LineChart>
            </ResponsiveContainer>
        </div>
    )
}