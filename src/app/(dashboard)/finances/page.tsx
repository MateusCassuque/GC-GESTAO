"use client"

import { useEffect, useState } from "react"
import { getDashboardKpis, Period } from "@/lib/mock/kpi-data"


import { DollarSign, ShoppingCart, Users, Truck } from "lucide-react"
import { DashboardFilters } from "./components/dashboard/DashboardFilters"
import { DashboardSkeleton } from "../(stores)/components/DashboardSkeleton"
import { AnimatedWrapper } from "./components/dashboard/AnimatedWrapper"
import { KpiCard } from "../(stores)/components/KpiCard"
import { RevenueChart } from "./components/dashboard/RevenueChart"
import { OrdersChart } from "./components/dashboard/OrdersChart"
import { RecentOrdersTable } from "./components/dashboard/RecentOrdersTable"

export default function DashboardPage() {
    const [period, setPeriod] = useState<Period>("30d")
    const [data, setData] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)
        getDashboardKpis(period).then(res => {
            setData(res)
            setLoading(false)
        })
    }, [period])

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Visão estratégica do ERP
                    </p>
                </div>

                <DashboardFilters value={period} onChange={setPeriod} />
            </div>

            {loading ? (
                <DashboardSkeleton />
            ) : (
                <AnimatedWrapper>
                    <div className="space-y-6">

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                            <KpiCard
                                title="Receita"
                                value={`${data.summary.revenue.toLocaleString("pt-AO")} Kz`}
                                growth={data.summary.revenueGrowth}
                                icon={<DollarSign className="h-6 w-6 text-primary" />}
                            />
                            <KpiCard
                                title="Pedidos"
                                value={data.summary.orders}
                                growth={data.summary.ordersGrowth}
                                icon={<ShoppingCart className="h-6 w-6 text-primary" />}
                            />
                            <KpiCard
                                title="Clientes"
                                value={data.summary.customers}
                                growth={data.summary.customersGrowth}
                                icon={<Users className="h-6 w-6 text-primary" />}
                            />
                            <KpiCard
                                title="Pendentes"
                                value={data.summary.pendingDeliveries}
                                icon={<Truck className="h-6 w-6 text-primary" />}
                            />
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="bg-card p-6 rounded-2xl shadow-sm">
                                <h2 className="font-semibold mb-4">Receita por período</h2>
                                <RevenueChart data={data.revenueByMonth} />
                            </div>

                            <div className="bg-card p-6 rounded-2xl shadow-sm">
                                <h2 className="font-semibold mb-4">Status dos pedidos</h2>
                                <OrdersChart data={data.ordersByStatus} />
                            </div>
                        </div>

                        <RecentOrdersTable orders={data.recentOrders} />
                    </div>
                </AnimatedWrapper>
            )}
        </div>
    )
}