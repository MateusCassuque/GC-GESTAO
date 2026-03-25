'use client'

import { StatusPieChart } from './components/StatusPieChart'
import { TopProductsTable } from './components/TopProductsTable'
import { TopCustomersTable } from './components/TopCustomersTable'
import { UsersByRoleTable } from './components/UsersByRoleTable'
import { useFinance, useStore, useUserStore } from '@/store'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { useEffect, useState } from 'react'
import { useOrderModal } from '@/store/orderModalStore'
import SettingsPage from '../settings/page'
import { DashboardSkeleton } from './components/DashboardSkeleton'
import FinaceRelatorio from '../finances/components/relatorios'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Copy, CopyCheck, Eye } from 'lucide-react'
import { TopDeliveriesTable } from './components/topDelivereisTable'
import { RecentOrdersTable } from './components/recentOrdersTable'


export default function DashboardPage() {
    const { KPI, loading } = useDashboardStore()
    const { loadCustomers, loadProducts } = useOrderModal()
    const { fetchKPI } = useFinance()
    const [copy, setCopy] = useState(false)

    const baseUrl = window.location.host.split('/')

    const { currentStore } = useStore()
    const { currentUser } = useUserStore()

    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
            loadCustomers(currentStore.id)
            loadProducts(currentStore.id)
        }

    }, [currentStore, currentUser])

    if (!currentUser?.storeId) return <SettingsPage />
    if (loading) return <div className="mx-auto p-6 my-10"><DashboardSkeleton /></div>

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
                            {currentStore?.description?.substring(0, 250)}
                        </div>
                    </div>

                    <div className="text-sm">
                        Telefone: <span className="font-semibold">{currentStore?.telefone}</span>
                    </div>

                    <div className="text-sm">
                        Endereço: <span className="font-semibold">{currentStore?.address}</span>
                    </div>
                </div>

                {false ? <div className="flex items-center gap-6">
                    <Button asChild size={'sm'} variant={'outline'}>
                        <Link href={`http://${currentStore?.slug}.${baseUrl[0]}`}>
                            Modo Cliente <Eye />
                        </Link>
                    </Button>

                    <Button size={'sm'} variant={'outline'}
                        onPointerLeave={() => setCopy(false)}
                        onClick={async (e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            await navigator.clipboard.writeText(`http://${currentStore?.slug}.${baseUrl[0]}`)
                            setCopy(true)
                        }}
                        className='cursor-pointer' >
                        Copiar link {copy ? <CopyCheck /> : <Copy />}
                    </Button>
                </div> : null}

                {/* Cabeçalho description */}
                <div>
                    <p className="text-muted-foreground">Visão geral do negócio</p>
                </div>

                {/* Gráficos e Tabelas */}

                {/* Relatórios */}
                <FinaceRelatorio />

                {/* Principais Entregadores */}
                <div className="grid gap-6 lg:grid-cols-2 mb-20">
                    <RecentOrdersTable orders={KPI?.deliveries.entregas} />
                    <TopDeliveriesTable deliveryMans={KPI?.deliveries.topDelivers || []} />
                </div>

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