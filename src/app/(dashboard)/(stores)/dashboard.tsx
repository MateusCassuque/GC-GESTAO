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
import { Copy, CopyCheck, Eye, Store } from 'lucide-react'
import { TopDeliveriesTable } from './components/topDelivereisTable'
import { RecentOrdersTable } from './components/recentOrdersTable'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/layout/PageHeader'
import { formatDate } from '@/lib/utils'
import { PlanModal } from './components/OrderModal/OrderModal'
import { usePlanModal } from '@/store/plan'
import DashboardPageTest from './components/painel'
import TopDashboard from './components/painel'


export default function DashboardPage({ storeId }: { storeId?: string }) {
    const { KPI, loading, fetchKpis } = useDashboardStore()
    const { loadCustomers, loadProducts } = useOrderModal()
    const { fetchKPI } = useFinance()
    const { loadDeliverys } = useOrderModal()
    const [copy, setCopy] = useState(false)

    const baseUrl = window.location.host.split('/')
    const { currentStore, currentStoreSlug } = useStore()
    const { currentUser } = useUserStore()
    const { openCreateModal } = usePlanModal()

    const planStatus = currentStore?.subscriptions?.status || currentStoreSlug?.subscriptions?.status
    const plan = currentStore?.subscriptions?.plan || currentStoreSlug?.subscriptions?.plan
    const admin = currentUser?.role === 'ADMIN'

    useEffect(() => {
        if (currentStore?.id) {
            fetchKPI(currentStore.id)
            loadCustomers(currentStore.id)
            loadProducts(currentStore.id)
        } else if (admin && storeId) {
            fetchKPI(storeId)
            loadCustomers(storeId)
            loadProducts(storeId)
            fetchKpis(storeId)
            loadDeliverys(storeId)
        }

    }, [currentStore, currentUser, storeId])



    if (!currentUser?.storeId && !admin) return <SettingsPage />
    if (loading) return <div className="mx-auto max-w-7xl py-6"><DashboardSkeleton /></div>

    return (
        <>
            <div className="mx-auto max-w-7xl space-y-5">
                <PageHeader
                    icon={Store}
                    title={currentStore?.name || currentStoreSlug?.name || 'Dashboard'}
                    badge={
                        <Link href={`/payments/${currentStore?.id || currentStoreSlug?.id || ''}/store`}>
                            <Badge variant={(planStatus === 'ACTIVE' ? 'outline' : 'destructive')}>
                                <p className={`${planStatus === 'ACTIVE' ? 'text-muted-foreground' : 'text-white'}`}>
                                    Plano {plan?.name} · {planStatus === 'PAST_DUE' ? 'Suspenso' : planStatus?.toLowerCase()}
                                </p>
                            </Badge>
                        </Link>
                    }
                    description={
                        <>
                            {admin ? (
                                <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                                    {!currentStore?.nif && !currentStoreSlug?.nif ? null : (
                                        <span>
                                            NIF: <span className="font-semibold text-foreground">{currentStore?.nif || currentStoreSlug?.nif}</span>
                                        </span>
                                    )}
                                    <span className="flex items-center gap-1.5">
                                        <span className={`size-2 rounded-full ${currentStore?.isActive || currentStoreSlug?.isActive ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                        {currentStore?.isActive || currentStoreSlug?.isActive ? 'Activa' : 'Desativada'}
                                    </span>
                                    <span>Telefone: <span className="font-semibold text-foreground">{currentStore?.telefone || currentStoreSlug?.telefone}</span></span>
                                    <span>Endereço: <span className="font-semibold text-foreground">{currentStore?.address || currentStoreSlug?.address}</span></span>
                                </span>
                            ) : (
                                <>Válido até <span className="font-medium text-foreground">{formatDate(currentStore?.subscriptions?.currentPeriodEnd || currentStoreSlug?.subscriptions?.currentPeriodEnd || '', true)}</span></>
                            )}
                        </>
                    }
                    actions={
                        <>
                            {!plan?.id
                                ? <Button size={'sm'} onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    openCreateModal()
                                }}>Registrar Plano</Button>
                                : <Button variant={'outline'} size={'sm'}>Actualizar Plano</Button>}

                            <Button asChild size={'sm'} variant={'outline'}>
                                <Link href={`http://${currentStore?.slug || currentStoreSlug?.slug}.${baseUrl[0]}`}>
                                    Modo Cliente <Eye />
                                </Link>
                            </Button>

                            <Button
                                size={'sm'}
                                variant={'outline'}
                                onPointerLeave={() => setCopy(false)}
                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    await navigator.clipboard.writeText(`http://${currentStore?.slug || currentStoreSlug?.slug}.${baseUrl[0]}`)
                                    setCopy(true)
                                }}
                                className='cursor-pointer'
                            >
                                Copiar link {copy ? <CopyCheck /> : <Copy />}
                            </Button>
                        </>
                    }
                />

                {admin && (currentStore?.description || currentStoreSlug?.description) ? (
                    <p className="line-clamp-2 max-w-3xl text-sm text-muted-foreground">
                        {currentStore?.description?.substring(0, 250) || currentStoreSlug?.description?.substring(0, 250)}
                    </p>
                ) : null}

                {KPI ? <TopDashboard data={KPI} /> : null}

                {/* Relatórios */}
                {/* <FinaceRelatorio storeId={storeId} /> */}

                {/* Principais Entregadores */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <RecentOrdersTable orders={KPI?.deliveries.entregas} />
                    <TopDeliveriesTable deliveryMans={KPI?.deliveries.topDelivers || []} />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <StatusPieChart data={KPI?.sales.data?.ordersByStatus || []} />
                    <TopProductsTable products={KPI?.sales.data?.salesProducts || []} />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <TopCustomersTable customers={KPI?.customers.topCustomer || []} />
                    <UsersByRoleTable users={KPI?.users.users || []} />
                </div>
            </div>
            <PlanModal />
        </>
    )
}