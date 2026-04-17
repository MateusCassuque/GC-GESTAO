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
import { Badge } from '@/components/ui/badge'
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
    if (loading) return <div className="mx-auto p-6 my-10"><DashboardSkeleton /></div>

    return (
        <>
            <div className="min-h-screen p-4">
                <div className="mx-auto max-w-7xl space-y-8">
                    {/* Header */}
                    <>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div className="flex flex-col gap-2">
                                <h1 className="text-2xl font-bold">{currentStore?.name || currentStoreSlug?.name}</h1>

                                {admin ?
                                    <>
                                        {!currentStore?.nif && !currentStoreSlug?.nif ? undefined : <div className="text-sm">
                                            NIF: <span className="font-semibold">{currentStore?.nif || currentStoreSlug?.nif}</span>
                                        </div>}

                                        <p className="text-sm text-muted-foreground">
                                            Status:
                                            <span className="ml-2 font-semibold text-green-600">
                                                {currentStore?.isActive || currentStoreSlug?.isActive ? 'Activo' : 'Desativada'}
                                            </span>
                                        </p>

                                        <div className="text-sm text-muted-foreground sm:max-w-3xl">
                                            {currentStore?.description?.substring(0, 250) || currentStoreSlug?.description?.substring(0, 250)}
                                        </div>
                                    </> : null
                                }
                            </div>

                            <div className="text-sm flex flex-col gap-2">
                                {admin ?
                                    <>
                                        <p> Telefone: <span className="font-semibold">{currentStore?.telefone || currentStoreSlug?.telefone}</span></p>
                                    </> : null
                                }
                                <Link href={`/payments/${currentStore?.id || currentStoreSlug?.id || ''}/store`}>
                                    <Badge variant={(planStatus === 'ACTIVE' ? 'outline' : 'destructive')} className={``} >
                                        <p className={`italic text-muted-foreground ${planStatus === 'ACTIVE' ? '' : 'text-white'}`}>Plano {plan?.name} -
                                            &nbsp;
                                            {planStatus === 'PAST_DUE' ? 'Suspenso' : planStatus?.toLowerCase()}
                                        </p>
                                    </Badge>
                                </Link>

                                {!plan?.id ? <Button size={'sm'} onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    openCreateModal()
                                }}>Registrar Plano</Button> : null}
                            </div>

                            <div className="text-sm flex flex-col gap-2">
                                {admin ?
                                    <>
                                        <p>
                                            Endereço: <span className="font-semibold">{currentStore?.address || currentStoreSlug?.address}</span>
                                        </p>
                                    </> : null
                                }

                                <p className='italic text-muted-foreground'>Válido até &nbsp;
                                    {formatDate(currentStore?.subscriptions?.currentPeriodEnd || currentStoreSlug?.subscriptions?.currentPeriodEnd || '', true)}
                                </p>

                                {plan?.id ? <Button variant={'outline'} size={'sm'}>Actualizar Plano</Button> : null}
                            </div>
                        </div>

                        {true ? <div className="flex items-center gap-6">
                            <Button asChild size={'sm'} variant={'outline'}>
                                <Link href={`http://${currentStore?.slug || currentStoreSlug?.slug}.${baseUrl[0]}`}>
                                    Modo Cliente <Eye />
                                </Link>
                            </Button>

                            <Button size={'sm'} variant={'outline'}
                                onPointerLeave={() => setCopy(false)}
                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    await navigator.clipboard.writeText(`http://${currentStore?.slug || currentStoreSlug?.slug}.${baseUrl[0]}`)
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
                    </>

                    {KPI ? <TopDashboard data={KPI} /> : null}

                    {/* Gráficos e Tabelas */}

                    {/* Relatórios */}
                    {/* <FinaceRelatorio storeId={storeId} /> */}

                    {/* Principais Entregadores */}
                    <div className="grid gap-6 lg:grid-cols-2 mb-20">
                        <RecentOrdersTable orders={KPI?.deliveries.entregas} />
                        <TopDeliveriesTable deliveryMans={KPI?.deliveries.topDelivers || []} />
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2">
                        <StatusPieChart data={KPI?.sales.data?.ordersByStatus || []} />
                        <TopProductsTable products={KPI?.sales.data?.salesProducts || []} />
                    </div>

                    <div className="grid gap-6 lg:grid-cols-2 mb-20">
                        <TopCustomersTable customers={KPI?.customers.topCustomer || []} />
                        <UsersByRoleTable users={KPI?.users.users || []} />
                    </div>
                </div>
                <PlanModal />
            </div>
        </>
    )
}