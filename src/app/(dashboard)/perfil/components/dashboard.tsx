'use client'

import { useEffect, useState } from 'react'
// import { useDashboardStore } from './store/dashboard-store'
import { Line, Bar } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js'
import KpiCard from './kpi-card'

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend
)

export default function DashboardPage() {
    // const { kpis, loading, fetchKpis } = useDashboardStore()
    const [monthFilter, setMonthFilter] = useState('Jun')

    // useEffect(() => {
    //     fetchKpis()
    // }, [fetchKpis])

    const lineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Receita (Kz)',
                data: [500000, 700000, 1200000, 800000, 1400000, 1600000],
                borderColor: '#6366F1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4
            }
        ]
    }

    const barData = {
        labels: ['Pedidos', 'Clientes'],
        datasets: [
            {
                label: 'Quantidade',
                data: [12000, 15000],
                backgroundColor: ['#6366F1', '#EC4899']
            }
        ]
    }

    return (
        <section className="space-y-6 mx-4 mb-20">
            {/* <h1 className="text-2xl font-semibold">Dashboard</h1> */}

            {/* KPIs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KpiCard label="Pedidos" value={'121 000'} loading={false} />
                <KpiCard label="Clientes" value={'179 000'} loading={false} />
                <KpiCard label="Receita" value={`Kz 120 000`} loading={false} />
                <KpiCard label="Taxa de sucesso" value={`${1}%`} loading={false} />
            </div>

            {/* Filtro */}
            <div className="flex items-center gap-4">
                <span className="font-medium">Filtrar mês:</span>
                <select
                    value={monthFilter}
                    onChange={(e) => setMonthFilter(e.target.value)}
                    className="rounded border bg-background px-2 py-1"
                >
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => (
                        <option key={m} value={m}>{m}</option>
                    ))}
                </select>
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-xl border bg-card p-4">
                    <h2 className="text-lg font-medium mb-4">Receita Mensal</h2>
                    <Line data={lineData} />
                </div>

                <div className="rounded-xl border bg-card p-4">
                    <h2 className="text-lg font-medium mb-4">Pedidos x Clientes</h2>
                    <Bar data={barData} />
                </div>
            </div>
        </section>
    )
}