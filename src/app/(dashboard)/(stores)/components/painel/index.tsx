'use client'

import { useMemo } from 'react'
import {
    Banknote,
    PackageCheck,
    ShoppingCart,
    TrendingUp,
} from 'lucide-react'
import { DashboardKPIs } from '@/types/kpi'
import { useFinance } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { formatCurrency } from '@/lib/utils'
import { KpiCard } from './kpi-card'
import { RevenueFlowChart } from './revenue-flow-chart'
import { OrdersStatusChart } from './orders-status-chart'
import { TopProductsChart } from './top-products-chart'
import { AccountsBreakdown } from './accounts-breakdown'
import { StockHealth } from './stock-health'
import { HighlightCard } from './highlight-card'
import { RecentOrdersCard } from './recent-orders-card'
import { RankingsCard, type RankingPerson, type TeamRole } from './rankings-card'

export default function TopDashboard({ data }: { data: DashboardKPIs }) {
    const { products, deliveryMans, customers: customerList } = useOrderModal()
    const { KPI: financeKPI } = useFinance()

    const sales = data?.sales?.data
    const financial = data?.financial
    const deliveries = data?.deliveries
    const stock = data?.stock?.data
    const customers = data?.customers

    /* ---------- índices para resolver nomes ---------- */
    const productNames = useMemo(() => {
        const map = new Map<string, string>()
        products.forEach((product) => map.set(product.id, product.name))
        return map
    }, [products])

    const customerNames = useMemo(() => {
        const map = new Map<string, string>()
        customerList.forEach((customer) => map.set(customer.id, customer.name))
        return map
    }, [customerList])

    const deliveryManById = useMemo(() => {
        const map = new Map<string, (typeof deliveryMans)[number]>()
        deliveryMans.forEach((man) => map.set(man.id, man))
        return map
    }, [deliveryMans])

    /* ---------- números do dia ---------- */
    const todayStatuses = sales?.hoje?.byStatusHoje ?? []
    const todayOrders = todayStatuses.reduce((acc, item) => acc + (item._count ?? 0), 0)
    const inRouteToday = todayStatuses
        .filter((item) => item.status === 'EM_ENTREGA')
        .reduce((acc, item) => acc + (item._count ?? 0), 0)
    const deliveredToday = todayStatuses
        .filter((item) => item.status === 'ENTREGUE')
        .reduce((acc, item) => acc + (item._count ?? 0), 0)

    const salesToday = sales?.hoje?.vendas ?? 0
    const pendingToday = sales?.hoje?.vendasPendentes ?? 0

    /* ---------- período de 30 dias ---------- */
    const current30 = sales?.esteMes?.valor ?? 0
    const previous30 = sales?.mesAnterior?.valor ?? 0
    const growth30 =
        previous30 > 0
            ? ((current30 - previous30) / previous30) * 100
            : current30 > 0
                ? 100
                : null

    /* ---------- entregas ---------- */
    const deliveryRate = deliveries?.rate ?? 0
    const totalDeliveries = deliveries?.totalDeliveries ?? 0
    const completedDeliveries = deliveries?.completed ?? 0

    /* ---------- séries e listas ---------- */
    const sparkline = (financeKPI?.dataLine ?? []).map((point) =>
        Math.abs(point.entrada ?? 0)
    )

    const topProducts = useMemo(
        () =>
            (sales?.salesProducts ?? [])
                .map((item) => ({
                    name: productNames.get(item.productId) ?? 'Produto',
                    quantity: item._sum?.quantity ?? 0,
                }))
                .slice(0, 6),
        [sales?.salesProducts, productNames]
    )

    const topDeliverers: RankingPerson[] = useMemo(
        () =>
            (deliveries?.topDelivers ?? [])
                .map((item) => {
                    const man = deliveryManById.get(item.deliveryManId)
                    return {
                        id: item.deliveryManId,
                        name: man?.name ?? 'Entregador',
                        image: man?.user?.image ?? null,
                        value: item._count?.deliveryManId ?? 0,
                    }
                })
                .filter((item) => Boolean(item.id)),
        [deliveries?.topDelivers, deliveryManById]
    )

    const topCustomers: RankingPerson[] = useMemo(
        () =>
            (customers?.topCustomer ?? []).map((item) => ({
                id: item.customerId,
                name: customerNames.get(item.customerId) ?? 'Cliente',
                value: item._sum?.total ?? 0,
            })),
        [customers?.topCustomer, customerNames]
    )

    const team: TeamRole[] = useMemo(
        () =>
            (data?.users?.users ?? [])
                .filter((item) => item.role !== 'CUSTOMER')
                .map((item) => ({ role: item.role, count: item._count ?? 0 }))
                .sort((a, b) => b.count - a.count),
        [data?.users?.users]
    )

    const contas = (financial?.contas ?? []).map((account) => ({
        id: account.id,
        name: account.name,
        bankName: account.bankName,
        balance: account.balance ?? 0,
    }))
    const totalBalance =
        financial?.balance ?? contas.reduce((acc, account) => acc + account.balance, 0)
    const caixa = financial?.caixa ?? 0

    const bestSaler = sales?.bestSaler
    const bestDelivery = topDeliverers[0]
    const bestCustomer = topCustomers[0]

    return (
        <div className="space-y-5">
            {/* ---------- KPIs principais ---------- */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <KpiCard
                    label="Faturação hoje"
                    value={salesToday}
                    format={formatCurrency}
                    icon={Banknote}
                    accent="emerald"
                    hint={
                        pendingToday > 0
                            ? `${formatCurrency(pendingToday)} por liquidar`
                            : 'Tudo liquidado'
                    }
                    spark={sparkline}
                />

                <KpiCard
                    label="Últimos 30 dias"
                    value={current30}
                    format={formatCurrency}
                    icon={TrendingUp}
                    accent="sky"
                    trend={growth30}
                    trendLabel={
                        previous30 > 0
                            ? `vs. ${formatCurrency(previous30)} nos 30 dias anteriores`
                            : 'Primeiro período com vendas'
                    }
                    delay={0.05}
                />

                <KpiCard
                    label="Pedidos hoje"
                    value={todayOrders}
                    icon={ShoppingCart}
                    accent="violet"
                    hint={`${deliveredToday} entregues · ${inRouteToday} em rota`}
                    delay={0.1}
                />

                <KpiCard
                    label="Taxa de entregas"
                    value={deliveryRate}
                    format={(value) =>
                        `${value.toLocaleString('pt-PT', { maximumFractionDigits: 0 })}%`
                    }
                    icon={PackageCheck}
                    accent="amber"
                    progress={deliveryRate}
                    progressLabel={`${completedDeliveries} de ${totalDeliveries} entregas concluídas`}
                    delay={0.15}
                />
            </div>

            {/* ---------- fluxo de caixa + funil ---------- */}
            <div className="grid gap-4 xl:grid-cols-3">
                <RevenueFlowChart
                    data={financeKPI?.dataLine}
                    className="xl:col-span-2"
                />
                <OrdersStatusChart data={sales?.ordersByStatus} />
            </div>

            {/* ---------- produtos, contas e stock ---------- */}
            <div className="grid gap-4 xl:grid-cols-3">
                <TopProductsChart products={topProducts} />
                <AccountsBreakdown contas={contas} total={totalBalance} caixa={caixa} />
                <StockHealth stock={stock} />
            </div>

            {/* ---------- destaques ---------- */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <HighlightCard
                    kind="seller"
                    title="Melhor vendedor"
                    name={bestSaler?.name}
                    value={formatCurrency(bestSaler?.valor ?? 0)}
                    meta={`${bestSaler?.quantity ?? 0} encomendas entregues`}
                    image={bestSaler?.image}
                />
                <HighlightCard
                    kind="delivery"
                    title="Melhor entregador"
                    name={bestDelivery?.name}
                    value={`${bestDelivery?.value ?? 0} entregas`}
                    meta="Entregas concluídas"
                    image={bestDelivery?.image}
                    delay={0.05}
                />
                <HighlightCard
                    kind="customer"
                    title="Melhor cliente"
                    name={bestCustomer?.name}
                    value={formatCurrency(bestCustomer?.value ?? 0)}
                    meta="Cliente com maior volume"
                    delay={0.1}
                />
            </div>

            {/* ---------- actividade recente ---------- */}
            <div className="grid gap-4 xl:grid-cols-3">
                <RecentOrdersCard
                    orders={deliveries?.entregas}
                    className="xl:col-span-2"
                />
                <RankingsCard
                    deliverers={topDeliverers}
                    customers={topCustomers}
                    team={team}
                />
            </div>
        </div>
    )
}
