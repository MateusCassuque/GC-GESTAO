"use client"

import { useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import { Line, Doughnut } from "react-chartjs-2"
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js"
import { useDeliveryStore, useOrderStore, useUserStore } from "@/store"
import StoreSettingsPage from "./components/StoreSettingsPage"
import { useStore } from "@/store/useStore"
import { ModalStore } from "./components/modalStore"
import SettingsPage from "../settings/page"
import { useOrderModal } from "@/store/orderModalStore"
import { StatCard } from "@/components/admin/stat-card"
import { Box, Boxes, Truck, UserCircle2, Users, WalletCards } from "lucide-react"
import { TruckIcon } from "@heroicons/react/20/solid"

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
)



// function generateLast30DaysRevenue() {
//     const data = []
//     let base = 250000

//     for (let i = 0; i < 30; i++) {
//         base += Math.random() * 80000 - 20000
//         data.push(Math.floor(base))
//     }

//     return data
// }

// function generateFakeOrders(count: number) {
//     const statuses = ["Pago", "Pendente", "Cancelado"]
//     const names = ["Carlos Mendes", "Ana Silva", "João Pedro", "Marta Lemos", "Luís Gomes"]

//     return Array.from({ length: count }).map((_, i) => ({
//         id: `ORD-${1000 + i}`,
//         customer: names[Math.floor(Math.random() * names.length)],
//         total: Math.floor(Math.random() * 150000 + 20000),
//         status: statuses[Math.floor(Math.random() * statuses.length)],
//     }))
// }


export default function StoreDashboardPage() {
    const { loadCustomers, loadProducts,loadDeliverys, customers, deliveryMans } = useOrderModal()
    const { orders, fetchOrders } = useOrderStore()
    const { deliveries, fetchDeliveries } = useDeliveryStore()

    const { currentUser } = useUserStore()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) {
            loadCustomers(currentStore.id)
            loadProducts(currentStore.id)
            fetchOrders(currentStore.id)
            loadDeliverys(currentStore.id)
            fetchDeliveries(currentStore.id)
        }
    }, [currentStore?.id, currentUser])

    // const totalRevenue = revenue.reduce((acc, v) => acc + v, 0)
    // const lastRevenue = revenue[revenue.length - 1]
    // const firstRevenue = revenue[0]
    // const growth = (((lastRevenue - firstRevenue) / firstRevenue) * 100).toFixed(1)

    // const revenueChart = {
    //     labels: revenue.map((_, i) => `Dia ${i + 1}`),
    //     datasets: [
    //         {
    //             label: "Receita diária (AOA)",
    //             data: revenue,
    //             borderColor: "#22c55e",
    //             backgroundColor: "rgba(34,197,94,0.15)",
    //             tension: 0.4,
    //             fill: true,
    //         },
    //     ],
    // }

    // const statusCount = {
    //     Pago: orders.filter(o => o.status === "Pago").length,
    //     Pendente: orders.filter(o => o.status === "Pendente").length,
    //     Cancelado: orders.filter(o => o.status === "Cancelado").length,
    // }

    // const ordersChart = {
    //     labels: ["Pago", "Pendente", "Cancelado"],
    //     datasets: [
    //         {
    //             data: [
    //                 statusCount.Pago,
    //                 statusCount.Pendente,
    //                 statusCount.Cancelado,
    //             ],
    //             backgroundColor: [
    //                 "rgba(34,197,94,0.7)",
    //                 "rgba(234,179,8,0.7)",
    //                 "rgba(239,68,68,0.7)",
    //             ],
    //         },
    //     ],
    // }

    if (!currentUser?.storeId) return <SettingsPage />

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold">{currentStore?.name}</h1>
                    <p className="text-sm text-muted-foreground">
                        Status:
                        <span className="ml-2 font-semibold text-green-600">
                            {currentStore?.isActive ? 'Activo' : 'Desativada'}
                        </span>
                    </p>

                    <div className="text-sm text-muted-foreground sm:max-w-3xl">
                        {currentStore?.description}
                    </div>
                </div>

                <div className="text-sm">
                    {/* Comissão: <span className="font-semibold">{fakeStore.commission}%</span> */}
                </div>
            </div>

            {/* KPI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
                <StatCard icon={WalletCards} title="Receitas" value={currentStore?.balances?.amount.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' }) || 0} />
                <StatCard icon={Box} title="Pedidos" value={orders.length || 0} />
                <StatCard icon={TruckIcon} title="Entregas" value={deliveries.length || 0} />
                <StatCard icon={UserCircle2} title="Entregadores" value={deliveryMans.length || 0} />
                <StatCard icon={Users} title="Clientes" value={customers.length || 0} />
            </div>

            {/* Charts */}
            {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-5">
                    <h2 className="font-semibold mb-4">Receita diária</h2>
                    <Line data={revenueChart} />
                </div>

                <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-5">
                    <h2 className="font-semibold mb-4">Pedidos por status</h2>
                    <Doughnut data={ordersChart} />
                </div>

            </div> */}

            {/* Últimos pedidos */}
            {/* <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-5">
                <h2 className="font-semibold mb-4">Últimos Pedidos</h2>

                <div className="space-y-4">
                    {orders.map(order => (
                        <div
                            key={order.id}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-3"
                        >
                            <div>
                                <p className="font-semibold">{order.id}</p>
                                <p className="text-sm text-muted-foreground">
                                    {order.customer}
                                </p>
                            </div>

                            <div className="text-sm">
                                {order.total.toLocaleString()} AOA
                            </div>

                            <div
                                className={`text-sm font-semibold ${order.status === "Pago"
                                    ? "text-green-600"
                                    : order.status === "Pendente"
                                        ? "text-yellow-500"
                                        : "text-red-500"
                                    }`}
                            >
                                {order.status}
                            </div>
                        </div>
                    ))}
                </div>
            </div> */}

        </div>
    )
}