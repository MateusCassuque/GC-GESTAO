"use client"

import { DashboardKPIs } from "@/types/kpi"
import { DeliveryStats } from "./DeliveryStats"
import { PaymentMethods } from "./PaymentMethods"
import { ProductSales } from "./ProductSales"
import { StatsCard } from "./StatsCard"
import { TopPerformer } from "./TopPerformer"
import { useEffect, useMemo } from "react"
import { useOrderModal } from "@/store/orderModalStore"
import { useFinance, useStore } from "@/store"
import { formatCurrency } from "@/lib/utils"


export default function TopDashboard({ data }: { data: DashboardKPIs }) {
    const { products } = useOrderModal()

    const { deliveryMans } = useOrderModal()
    const kpi = useMemo(() => {
        return data
    }, [data])

    const totalVendas = kpi.sales.data?.topProducts.reduce((acc, p) => acc + p._sum.quantity, 0)

    return (
        <div className="p-6 space-y-6">
            {/* Stats */}
            <div className="grid md:grid-cols-5 gap-4">
                {kpi.sales.data?.hoje.vendas ? <StatsCard title="Vendas Hoje" value={formatCurrency(kpi.sales.data.hoje.vendas)} /> : null}

                {kpi.sales.data?.hoje.vendasPendentes ? <StatsCard title="Valores Pendentes Hoje" value={formatCurrency(kpi.sales.data.hoje.vendasPendentes)} /> : null}

                {kpi.sales.data?.hoje.byStatusHoje.map(vh => (
                    <StatsCard
                        title={`Total ${vh.status === 'EM_ENTREGA' ? 'em rota' : vh.status.toLowerCase()} hoje`}
                        value={vh._count}
                    />
                ))}
            </div>

            {/* Top performers */}
            <div className="grid md:grid-cols-2 gap-6">
                {kpi.sales.data?.bestSaler ? <TopPerformer
                    title="Melhor Vendedor"
                    name={kpi.sales.data.bestSaler.name}
                    value={formatCurrency(kpi.sales.data.bestSaler.valor || 0)}
                    quantity={kpi.sales.data.bestSaler.quantity}
                    image={kpi.sales.data.bestSaler.image}
                    color="from-blue-600 to-indigo-600"
                /> : null
                }
                {kpi.deliveries.topDelivers[0]?.deliveryManId ? <TopPerformer
                    title="Melhor Entregador"
                    name={deliveryMans.find(dly => dly.id === kpi.deliveries.topDelivers[0].deliveryManId)?.name}
                    image={deliveryMans.find(dly => dly.id === kpi.deliveries.topDelivers[0].deliveryManId)?.user?.image}
                    value={kpi.deliveries.topDelivers[0]._count.deliveryManId}
                    color="from-green-600 to-emerald-600"
                /> : null
                }
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-4">
                {kpi.sales.data?.esteMes ? <StatsCard title="Vendas do Mês" value={formatCurrency(kpi.sales.data.esteMes.valor)} trend={`${kpi.sales.data.esteMes.grown.toFixed()}%`} /> : null
                }
                {kpi.sales.data?.mesAnterior ? <StatsCard title="Mês Anterior" value={formatCurrency(kpi.sales.data.mesAnterior.valor)} trend={`${kpi.sales.data.mesAnterior.grown.toFixed()}%`} /> : null}

                {kpi.deliveries.entregas.length ? <StatsCard title="Entregas"
                    value={kpi.deliveries.entregas.length}
                    trend={`+${((kpi.deliveries.entregas.length / kpi.deliveries.totalDeliveries) * 100).toFixed()}%`} /> : null
                }

                <StatsCard title="Vendedores Ativos" value={kpi?.users.users?.filter(u => u.role === 'STORE_OWNER' || u.role === 'STORE_SALES').length} trend="+1" />
            </div>

            {/* Middle */}
            <div className="grid md:grid-cols-3 gap-6">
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