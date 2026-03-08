'use client'

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { useStock, useStore } from "@/store"
import { useEffect } from "react"
import { BikeIcon, DollarSign, Plus, Users2 } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"

export function DeliveryStockKpis() {
    const { deliveryStockkpi } = useStock()

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <StatCard
                icon={BikeIcon}
                title="Unidades com entregadores"
                delay={0.5}
                value={deliveryStockkpi?.totalUnidades || 0}
            />

            <StatCard
                icon={DollarSign}
                title="Valor consignado"
                delay={0.5}
                value={formatCurrency(deliveryStockkpi?.totalConsigned || 0)}
            />

            <StatCard
                icon={Users2}
                title="Entregadores activos"
                delay={0.5}
                value={deliveryStockkpi?.totalDeliverys || 0}
            />

        </div>
    )
}