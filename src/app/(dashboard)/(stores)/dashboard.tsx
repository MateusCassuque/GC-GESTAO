'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Copy, CopyCheck, Eye, Store } from 'lucide-react'
import { useFinance, useStore, useUserStore } from '@/store'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { useOrderModal } from '@/store/orderModalStore'
import { usePlanModal } from '@/store/plan'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatDate } from '@/lib/utils'
import SettingsPage from '../settings/page'
import { DashboardSkeleton } from './components/DashboardSkeleton'
import { PlanModal } from './components/OrderModal/OrderModal'
import TopDashboard from './components/painel'

export default function DashboardPage({ storeId }: { storeId?: string }) {
    const { KPI, loading, fetchKpis } = useDashboardStore()
    const { loadCustomers, loadProducts, loadDeliverys } = useOrderModal()
    const { fetchKPI } = useFinance()
    const [copy, setCopy] = useState(false)
    const [host, setHost] = useState('')

    const { currentStore, currentStoreSlug } = useStore()
    const { currentUser } = useUserStore()
    const { openCreateModal, openUpdateModal } = usePlanModal()

    const admin = currentUser?.role === 'ADMIN'
    const activeStoreId = admin && storeId ? storeId : currentStore?.id

    // Lido apenas no cliente, para evitar divergências na hidratação.
    useEffect(() => {
        if (typeof window !== 'undefined') setHost(window.location.host)
    }, [])

    const baseUrl = host.split('/')

    const planStatus = currentStore?.subscriptions?.status || currentStoreSlug?.subscriptions?.status
    const plan = currentStore?.subscriptions?.plan || currentStoreSlug?.subscriptions?.plan

    useEffect(() => {
        if (!activeStoreId) return

        fetchKPI(activeStoreId)
        loadCustomers(activeStoreId)
        loadProducts(activeStoreId)

        if (admin) {
            fetchKpis(activeStoreId)
            loadDeliverys(activeStoreId)
        }
    }, [
        activeStoreId,
        admin,
        fetchKPI,
        loadCustomers,
        loadProducts,
        fetchKpis,
        loadDeliverys,
    ])

    if (!currentUser?.storeId && !admin) return <SettingsPage />

    return (
        <>
            <div className="mx-auto max-w-7xl space-y-5">
                <PageHeader
                    icon={Store}
                    eyebrow="Visão geral"
                    title={currentStore?.name || currentStoreSlug?.name || 'Dashboard'}
                    badge={
                        <Link href={`/payments/${currentStore?.id || currentStoreSlug?.id || ''}/store`}>
                            <Badge variant={planStatus === 'ACTIVE' ? 'outline' : 'destructive'}>
                                <p className={planStatus === 'ACTIVE' ? 'text-muted-foreground' : 'text-white'}>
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
                                : <Button variant={'outline'} size={'sm'} onClick={(e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    openUpdateModal()
                                }}>Actualizar Plano</Button>}

                            <Button asChild size={'sm'} variant={'outline'}>
                                <Link href={`http://${baseUrl[0]}/store/${currentStore?.slug || currentStoreSlug?.slug}`} target="_blank" rel="noopener noreferrer">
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
                                    await navigator.clipboard.writeText(`http://${baseUrl[0]}/store/${currentStore?.slug || currentStoreSlug?.slug}`)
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

                {loading && !KPI ? (
                    <DashboardSkeleton />
                ) : KPI ? (
                    <TopDashboard data={KPI} />
                ) : (
                    <DashboardSkeleton />
                )}
            </div>
            <PlanModal />
        </>
    )
}
