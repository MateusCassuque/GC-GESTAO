'use client'

import { StatusPieChart } from './components/StatusPieChart'
import { TopProductsTable } from './components/TopProductsTable'
import { TopCustomersTable } from './components/TopCustomersTable'
import { UsersByRoleTable } from './components/UsersByRoleTable'
import { KPI } from '@/types/dashboard'
import { useStore, useUserStore } from '@/store'
import { ChartArea, ShoppingBag, ShoppingCart, WalletCards } from 'lucide-react'
import { StatCard } from '@/components/admin/stat-card'
import { formatCurrency } from '@/lib/utils'
import { useDashboardStore } from '@/store/dashboard-store'
import { useEffect } from 'react'
import { useOrderModal } from '@/store/orderModalStore'
import SettingsPage from '../settings/page'
import { DashboardSkeleton } from './components/DashboardSkeleton'


export default function DashboardPage() {
    const { fetchKpis, KPI, loading } = useDashboardStore()
    const { loadCustomers, loadProducts } = useOrderModal()

    const { currentStore } = useStore()
    const { currentUser } = useUserStore()



    useEffect(() => {
        if (currentStore?.id) {
            fetchKpis(currentStore.id)
            loadCustomers(currentStore.id)
            loadProducts(currentStore.id)
        }
    }, [fetchKpis, currentStore])

    if (!currentUser?.storeId) return <SettingsPage />
    if (loading) return <DashboardSkeleton />

    return (
        <div className="min-h-screen bg-background p-4">
            <div className="mx-auto max-w-7xl space-y-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-2xl font-bold">{currentStore?.name}</h1>
                        {!currentStore?.nif ? undefined : <div className="text-sm">
                            NIF: <span className="font-semibold">{currentStore.nif}</span>
                        </div>}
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
                        Telefone: <span className="font-semibold">{currentStore?.telefone}</span>
                    </div>

                    <div className="text-sm">
                        Endereço: <span className="font-semibold">{currentStore?.address}</span>
                    </div>
                </div>

                {/* Cabeçalho description */}
                <div>
                    <p className="text-muted-foreground">Visão geral do negócio</p>
                </div>

                {/* Cards Financeiros */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                    <StatCard
                        icon={WalletCards}
                        title="Receitas"
                        growth={KPI?.financial.revenue.change}
                        value={formatCurrency(KPI?.financial.balance || 0)}
                        delay={0.4}
                    />

                    <StatCard
                        icon={ShoppingCart}
                        title="Total Pedidos"
                        value={KPI?.sales.data.totalOrders}
                        delay={0.5}
                    />

                    <StatCard
                        icon={ShoppingBag}
                        title="Unidade em Estoque"
                        value={KPI?.stock.data.totalStock}
                        delay={0.7}
                    />
                    <StatCard
                        icon={ChartArea}
                        title="Pedidos Entregues"
                        value={KPI?.deliveries.completed}
                        growth={Number.parseInt(KPI?.deliveries.rate.toFixed() || '0')}
                        delay={1.0}
                    />
                </div>

                {/* Cards de Vendas, Estoque, Clientes, Entregas */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {/* <MetricCard
                        title="Ticket Médio"
                        value={sales.data.averageTicket}
                        prefix="R$ "
                        delay={0.6}
                    /> */}

                    {/* <StatCard
                    icon={TruckIcon}
                        title="Entregas Finalizadas"
                        value={deliveries.completed}
                        delay={0.9}
                    /> */}
                </div>

                {/* Gráficos e Tabelas */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <StatusPieChart data={KPI?.sales.data.ordersByStatus || []} />
                    <TopProductsTable products={KPI?.sales.data.topProducts || []} />
                </div>

                <div className="grid gap-6 lg:grid-cols-2 mb-20">
                    <TopCustomersTable customers={KPI?.customers.topCustomer || []} />
                    <UsersByRoleTable users={KPI?.users.users || []} />
                </div>
            </div>
        </div>
    )
}