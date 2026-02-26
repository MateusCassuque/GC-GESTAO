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
import { useDeliveryStore, useFinance, useOrderStore, useUserStore } from "@/store"
import StoreSettingsPage from "./components/StoreSettingsPage"
import { useStore } from "@/store/useStore"
import { ModalStore } from "./components/modalStore"
import SettingsPage from "../settings/page"
import { useOrderModal } from "@/store/orderModalStore"
import { StatCard } from "@/components/admin/stat-card"
import { Box, Boxes, LucideCircleDollarSign, Truck, UserCircle2, Users, WalletCards } from "lucide-react"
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


export default function StoreDashboardPage() {
    const { loadCustomers, loadProducts, loadDeliverys, customers, deliveryMans } = useOrderModal()
    const { orders, fetchOrders } = useOrderStore()
    const { deliveries, fetchDeliveries } = useDeliveryStore()
    const { KPI, ledger, fetchKPI, fetchLedger } = useFinance()

    const { currentUser } = useUserStore()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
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

    const statusCount = {
        Pago: 10,
        Pendente: 10,
        Cancelado: 10,
    }

    const ordersChart = {
        labels: ["Lucros", "Total de Entradas", "Total de Saidas"],
        datasets: [
            {
                data: [
                    KPI.lucro,
                    KPI.totalEntradas,
                    KPI.totalSaidas * -1,
                ],
                backgroundColor: [
                    "rgba(34,197,94,0.7)",
                    "rgba(234,179,8,0.7)",
                    "rgba(239,68,68,0.7)",
                ],
            },
        ],
    }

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
                    {/* Comissão: <span className="font-semibold">{10}%</span> */}
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* <div className="bg-white dark:bg-zinc-900 shadow-lg rounded-2xl p-5">
                    <h2 className="font-semibold mb-4">Receita diária</h2>
                    <Line data={revenueChart} />
                </div> */}

                <div className="bg-card shadow-lg rounded-2xl py-5 px-2 sm:p-5 sm:w-[85%]">
                    <StatCard
                        notBorder
                        icon={WalletCards}
                        title="Receitas"
                        mode="success"
                        value={currentStore?.balances?.amount.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' }) || 0}
                    />

                    <h2 className="font-semibold mb-4">Banço Geral</h2>
                    <Doughnut data={ordersChart} />
                </div>

                {/* KPI */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-20">

                    <StatCard
                        icon={LucideCircleDollarSign}
                        title="Lucros" value={KPI.lucro.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' }) || 0}
                        mode="success"
                    />

                    <StatCard
                        icon={LucideCircleDollarSign}
                        title="Margem de Lucros"
                        value={`${KPI.margem.toFixed()}%`}
                        mode="info"
                    />

                    <StatCard
                        icon={LucideCircleDollarSign}
                        title="Total de Entradas"
                        value={KPI.totalEntradas.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' }) || 0}
                        mode="panding"
                    />

                    <StatCard
                        icon={LucideCircleDollarSign}
                        title="Total de Saidas"
                        value={(KPI.totalSaidas * -1).toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' }) || 0}
                        mode="error"
                    />

                    <StatCard
                        icon={Box}
                        title="Pedidos"
                        value={orders.length || 0}
                        // mode="info"
                        />

                    <StatCard
                        icon={TruckIcon}
                        title="Entregas"
                        value={deliveries.length || 0}
                        mode="info"
                        />

                    <StatCard
                        icon={UserCircle2}
                        title="Entregadores"
                        value={deliveryMans.length || 0}
                        mode="info"
                        />

                    <StatCard
                        icon={Users}
                        title="Clientes"
                        value={customers.length || 0}
                        // mode="info"
                        />
                </div>
            </div>


            {/* Últimos pedidos */}


        </div>
    )
}