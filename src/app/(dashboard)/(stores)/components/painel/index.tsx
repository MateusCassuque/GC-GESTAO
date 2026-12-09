"use client"

import { DashboardKPIs } from "@/types/kpi"
import { DeliveryStats } from "./DeliveryStats"
import { PaymentMethods } from "./PaymentMethods"
import { ProductSales } from "./ProductSales"
import { StatsCard } from "./StatsCard"
import { TopPerformer } from "./TopPerformer"
import { useMemo } from "react"
import { useOrderModal } from "@/store/orderModalStore"
import { formatCurrency } from "@/lib/utils"
import { Banknote, Bike, CalendarDays, Clock, ShoppingCart, TrendingUp, Users } from "lucide-react"


export default function TopDashboard({ data }: { data: DashboardKPIs }) {
    const { products } = useOrderModal()

    const { deliveryMans } = useOrderModal()
    const kpi = useMemo(() => {
        return data
    }, [data])

    const totalVendas = kpi.sales.data?.topProducts.reduce((acc, p) => acc + p._sum.quantity, 0)

    return (
        <div className="space-y-7">
            {/* Hoje */}
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Hoje</h2>
                    <span aria-hidden className="hairline h-px flex-1" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatsCard icon={Banknote} title="Vendas Hoje" value={formatCurrency(kpi.sales.data?.hoje.vendas ?? 0)} />

                    <StatsCard icon={Clock} title="Pendentes Hoje" value={formatCurrency(kpi.sales.data?.hoje.vendasPendentes ?? 0)} delay={0.05} />

                    {(kpi.sales.data?.hoje.byStatusHoje || []).slice(0, 2).map((vh, i) => (
                        <StatsCard
                            key={vh.status}
                            icon={vh.status === 'EM_ENTREGA' ? Bike : ShoppingCart}
                            title={`${vh.status === 'EM_ENTREGA' ? 'Em rota' : vh.status.replace('_', ' ').toLowerCase()} hoje`}
                            value={vh._count}
                            delay={0.1 + i * 0.05}
                        />
                    ))}
                </div>
            </div>

            {/* Top performers */}
            <div className="grid md:grid-cols-2 gap-4">
                {kpi.sales.data?.bestSaler ? <TopPerformer
                    title="Melhor Vendedor"
                    name={kpi.sales.data.bestSaler.name}
                    value={formatCurrency(kpi.sales.data.bestSaler.valor || 0)}
                    quantity={kpi.sales.data.bestSaler.quantity}
                    image={kpi.sales.data.bestSaler.image}
                    accent="blue"
                /> : null
                }
                {kpi.deliveries.topDelivers[0]?.deliveryManId ? <TopPerformer
                    title="Melhor Entregador"
                    name={deliveryMans.find(dly => dly.id === kpi.deliveries.topDelivers[0].deliveryManId)?.name}
                    image={deliveryMans.find(dly => dly.id === kpi.deliveries.topDelivers[0].deliveryManId)?.user?.image}
                    value={kpi.deliveries.topDelivers[0]._count.deliveryManId}
                    accent="green"
                /> : null
                }
            </div>

            {/* Este mês */}
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Actividade</h2>
                    <span aria-hidden className="hairline h-px flex-1" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatsCard
                        icon={TrendingUp}
                        title="Vendas do Mês"
                        value={formatCurrency(kpi.sales.data?.esteMes.valor ?? 0)}
                        trend={kpi.sales.data?.esteMes ? `${kpi.sales.data.esteMes.grown.toFixed()}%` : undefined}
                    />

                    <StatsCard
                        icon={CalendarDays}
                        title="Mês Anterior"
                        value={formatCurrency(kpi.sales.data?.mesAnterior.valor ?? 0)}
                        trend={kpi.sales.data?.mesAnterior ? `${kpi.sales.data.mesAnterior.grown.toFixed()}%` : undefined}
                        delay={0.05}
                    />

                    <StatsCard
                        icon={Bike}
                        title="Entregas"
                        value={kpi.deliveries.entregas.length}
                        trend={kpi.deliveries.totalDeliveries ? `+${((kpi.deliveries.entregas.length / kpi.deliveries.totalDeliveries) * 100).toFixed()}%` : undefined}
                        delay={0.1}
                    />

                    <StatsCard
                        icon={Users}
                        title="Vendedores Ativos"
                        value={kpi?.users.users?.filter(u => u.role === 'STORE_OWNER' || u.role === 'STORE_SALES').length ?? 0}
                        delay={0.15}
                    />
                </div>
            </div>

            {/* Middle */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {kpi.sales.data?.topProducts ? <ProductSales products={kpi.sales.data.topProducts.map(pr => {
                    return {
                        name: products.find(p => p.id === pr.productId)?.name || '',
                        grown: ((pr._sum.quantity / totalVendas) * 100),
                        total: pr._sum.quantity
                    }
                }) || []} /> : null}

                {kpi.financial.contas.length ? <PaymentMethods contas={kpi.financial.contas.map(c => {
                    return {
                        name: c.bankName || '',
                        total: c.balance
                    }
                })} /> : null
                }

                {kpi.sales.data?.ordersByStatus ? <DeliveryStats entregas={kpi.sales.data?.ordersByStatus.map(or => {
                    return {
                        status: or.status,
                        total: or._count
                    }
                })} /> : null
                }
            </div>
        </div>
    )
}