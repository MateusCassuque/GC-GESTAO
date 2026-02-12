import { Line } from 'recharts'
import KpiCard from './kpi-card'
import { useStore } from '@/store/store'
import { useEffect } from 'react'
import { useUserStore } from '@/store'



const data = {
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

export default function DashboardComponent() {
    const { fetchStores } = useStore()
    const { currentUser } = useUserStore()

    useEffect(() => { fetchStores() }, [fetchStores, currentUser])

    return (
        <section className="space-y-4 md:space-y-6 p-4 ">
            {/* <h1 className="text-2xl font-semibold mt-5 mb-20">Dashboard</h1> */}

            {/* KPIs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <KpiCard label="Pedidos" value="1.284" />
                <KpiCard label="Clientes" value="312" />
                <KpiCard label="Receita" value="Kz 4.2M" />
                <KpiCard label="Taxa de sucesso" value="92%" />
            </div>

            {/* Gráfico */}
            <div className="mt-6 rounded-2xl border shadow bg-card p-4">
                <h2 className="text-lg font-medium mb-4">Receita Mensal</h2>
                <Line data={data} />
            </div>
        </section>
    )
}
