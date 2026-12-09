'use client'

import { Button } from "@/components/ui/button"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { DeliveryStockModal } from "./components/deliveryStockModal"
import { useStock, useStore } from "@/store"
import { useEffect } from "react"
import { DeliveryStockCards } from "./components/DeliveryStockGridCards"
import { Bike, Plus } from "lucide-react"
import { PageHeader } from "@/components/layout/PageHeader"
import { DeliveryStockKpis } from "./components/DeliveryStockKpis"

export default function DeliveryStockPage() {
    const { OpenModal } = useDeliveryStock()
    const { fetchStockDelivery, stockDelivery } = useStock()
    const { currentStore } = useStore()


    useEffect(() => {
        if (currentStore?.id) {
            fetchStockDelivery(currentStore.id)
        }
    }, [currentStore, fetchStockDelivery])

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Bike}
                title="Stock dos Entregadores"
                description="Gestão de stock em consignação com a equipa de entrega"
                actions={
                    <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            OpenModal('ASSIGN')
                        }}
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Atribuir
                    </Button>
                }
            />

            <DeliveryStockKpis />
            <DeliveryStockModal/>
            <DeliveryStockCards stock={stockDelivery} />
        </div>
    )
}