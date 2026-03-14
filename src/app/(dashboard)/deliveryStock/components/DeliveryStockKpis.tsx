'use client'

import { useStock } from "@/store"
import { BikeIcon, DollarSign, Users2 } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { useDashboardStore } from "@/store/stock/dashboard-store"

export function DeliveryStockKpis() {
    const { totalPendente } = useStock()
    const { KPI } = useDashboardStore()

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <StatCard
                icon={BikeIcon}
                title="Unidades com entregadores"
                delay={0.5}
                value={KPI?.stock.data.deliveryStock || 0}
            />

            <StatCard
                icon={DollarSign}
                title="Total Pendente"
                delay={0.5}
                value={formatCurrency(totalPendente)}
            />

            <StatCard
                icon={Users2}
                title="Entregadores activos"
                delay={0.5}
                value={KPI?.stock.data.activeDeliverys || 0}
            />

            <StatCard
                icon={DollarSign}
                title="Valor consignado"
                delay={0.5}
                value={formatCurrency(KPI?.stock.data.totalConsigned || 0)}
            />
        </div>
    )
}