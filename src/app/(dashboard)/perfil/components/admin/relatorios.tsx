'use client'

import { UsersByRoleTable } from "@/app/(dashboard)/(stores)/components/UsersByRoleTable"
import { StatCard } from "@/components/admin/stat-card"
import { LogoLoading } from "@/components/layout"
import { Input } from "@/components/ui/input"
import { formatDate } from "@/lib/utils"
import { useUserStore } from "@/store"
import { useAdminKPI } from "@/store/admin"
import { LayoutDashboard, BikeIcon, Package, Search, Store, Users, Users2 } from "lucide-react"
import { useEffect } from "react"
import { PageHeader } from "@/components/layout/PageHeader"
import { TopTable } from "./TopTable"
import { DashboardSkeleton } from "@/app/(dashboard)/(stores)/components/DashboardSkeleton"
import { StatusPieChart } from "@/app/(dashboard)/(stores)/components/StatusPieChart"

export default function Relatorios() {
    const { currentUser } = useUserStore()
    const { fetchKPI, loading, kpi } = useAdminKPI()


    useEffect(() => {
        fetchKPI()
    }, [fetchKPI, currentUser])

    if (loading) return <DashboardSkeleton />

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={LayoutDashboard}
                title={currentUser?.name || 'Visão Geral'}
                description={`Luanda · ${formatDate(new Date(), true)} · Sessão de ${currentUser?.role}`}
            />

            {/* Cards Financeiros */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                <StatCard
                    icon={Store}
                    title="Lojas"
                    value={kpi?.totalStores}
                    delay={0.1}
                />

                <StatCard
                    icon={Users}
                    title="Usuários"
                    value={kpi?.totalUsers}
                    delay={0.15}
                />

                <StatCard
                    icon={Users2}
                    title="Clientes"
                    value={kpi?.totalClientes}
                    delay={0.2}
                />

                <StatCard
                    icon={BikeIcon}
                    title="Entregadores"
                    value={kpi?.totalEntregadores}
                    delay={0.25}
                />

                <StatCard
                    icon={Package}
                    title="Encomendas"
                    value={kpi?.totalEncomendas}
                    delay={0.3}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <TopTable
                    name="Loja"
                    title="Usuários por Loja"
                    tops={kpi?.usersStore || []}
                    isTotal
                />
                <UsersByRoleTable users={kpi?.usersRole.map(u => {
                    return {
                        _count: u._count.role,
                        role: u.role
                    }
                }) || []} />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <TopTable
                    name="Loja"
                    title="Pedidos por Loja"
                    tops={kpi?.ordersStore || []}
                    isTotal
                />

                <StatusPieChart
                    data={kpi?.ordersStatus.map(u => {
                        return {
                            _count: u._count.status,
                            status: u.status
                        }
                    }) || []}
                />
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <TopTable
                    name="Cliente"
                    title="Principais Clientes"
                    tops={kpi?.topCustomer || []}
                    isTotal
                    isValue
                />

                <TopTable
                    name="Entregador"
                    title="Principais Entregadores"
                    tops={kpi?.topDelivers || []}
                    isTotal
                />
            </div>
        </div>
    )
}

