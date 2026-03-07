'use client'

import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { DeliveryStockModal } from "./components/deliveryStockModal"
import { useStock, useStore } from "@/store"
import { useEffect } from "react"
import { DeliveryStockTable } from "./components/old/DeliveryStockTable"
import { DollarSign, Plus } from "lucide-react"
import { DeliveryStockKpis } from "./components/DeliveryStockKpis"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"

export default function DeliveryStockPage() {
    const { OpenModal } = useDeliveryStock()
    const { fetchStockDelivery, fetchDeliveryKPI, stockDelivery } = useStock()
    const { currentStore } = useStore()


    useEffect(() => {
        if (currentStore?.id) {
            fetchStockDelivery(currentStore.id)
            fetchDeliveryKPI(currentStore.id)
        }
    }, [currentStore, fetchStockDelivery])

    return (
        <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between">
                <div className="">
                    <h1 className="text-2xl font-bold">
                        Stock dos Entregadores
                    </h1>

                    <p className="text-muted-foreground">
                        Gestão de stock em consignação
                    </p>
                </div>

                <div className="m-4">
                    <Button
                        className="w-full"
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            OpenModal('ASSIGN')
                        }}> {'Atribuir'} <Plus /></Button>
                </div>
            </div>

            <DeliveryStockKpis />
            <DeliveryStockTable stock={stockDelivery} />
            <DeliveryStockModal />
        </div>
    )
}