'use client'

import { useEffect } from 'react'
import { useStock, useUsers, useUserStore } from '@/store'
import { OrderModal } from '@/app/(dashboard)/orders/components/OrderModal/OrderModal'
import { DeliveryStockModal } from '@/app/(dashboard)/deliveryStock/components/deliveryStockModal'
import { DeliveryStockCard } from '@/app/(dashboard)/deliveryStock/components/DeliveryCard'
import { LogoLoading } from '@/components/layout'
import { PageHeader } from '@/components/layout/PageHeader'
import { Boxes } from 'lucide-react'



export default function Page() {
    const { currentUser, loading: lu } = useUserStore()
    const { getDeliveryManStock, stockDeliveryMan, loading } = useStock()
    const { currentParceiro } = useUsers()

    useEffect(() => {
        if (currentParceiro?.id) getDeliveryManStock(currentParceiro?.deliveryMan?.id || '')
    }, [currentParceiro])

    if (loading || lu) return <LogoLoading />

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Boxes}
                title="Stock"
                description="Produtos em consignação deste entregador"
            />

            {/* User KPI */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stockDeliveryMan.map((e) => {
                    return (
                        <DeliveryStockCard
                            deliveryManId={currentParceiro?.id || ''}
                            qtDevolvido={e.quantityReturned}
                            qtInicial={e.quantityAssigned}
                            qtVendido={e.quantitySold}
                            restante={e.quantityRemaining}
                            titulo={e.product?.name}
                            key={e.id}
                            totalPendente={e.totalPendente}
                            items={e.totalQtPendente}
                            deliveryStock={e}
                        />
                    )
                })}
            </div>

            <OrderModal />
            <DeliveryStockModal />
        </div>
    )
}