'use client'

import { UsersByRoleTable } from "@/app/(dashboard)/(stores)/components/UsersByRoleTable"
import { StatCard } from "@/components/admin/stat-card"
import { LogoLoading } from "@/components/layout"
import { Input } from "@/components/ui/input"
import { formatDate } from "@/lib/utils"
import { useUserStore } from "@/store"
import { useAdminKPI } from "@/store/admin"
import { BikeIcon, Package, Search, Store, Users, Users2 } from "lucide-react"
import { useEffect } from "react"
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
        <main className="flex-1 flex">
            <div className="flex-1 flex flex-col p-4 gap-5">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="sm:text-2xl text-xl font-bold">{currentUser?.name}</h1>
                        <div className="text-sm text-muted-foreground italic">
                            Luanda <span className="">{formatDate(new Date(), true)}</span>
                        </div>
                    </div>

                    <p className="text-sm text-muted-foreground">
                        <span className="ml-2 font-semibold text-green-600">
                            {currentUser?.role}
                        </span>
                    </p>
                </div>


                <div className="p-4">
                    <p className="text-muted-foreground">Visão geral do negócio</p>
                </div>

                {/* Cards Financeiros */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 mb-20">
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
                        delay={0.2}
                    />

                    <StatCard
                        icon={Users2}
                        title="Clientes"
                        value={kpi?.totalClientes}
                        delay={0.3}

                    />

                    <StatCard
                        icon={BikeIcon}
                        title="Entragadores"
                        value={kpi?.totalEntregadores}
                        delay={0.4}
                    />


                    <StatCard
                        icon={Package}
                        title="Encomendas"
                        value={kpi?.totalEncomendas}
                        delay={0.5}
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

                <div className="grid gap-6 lg:grid-cols-2 not-sm:mb-20">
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
        </main>
    )
}

