'use client'

import { useEffect } from 'react'
import { useStock, useUsers, useUserStore } from '@/store'
import { OrderModal } from '@/app/(dashboard)/orders/components/OrderModal/OrderModal'
import { DeliveryStockModal } from '@/app/(dashboard)/deliveryStock/components/deliveryStockModal'
import { DeliveryStockCard } from '@/app/(dashboard)/deliveryStock/components/DeliveryCard'
import { LogoLoading } from '@/components/layout'



export default function Page() {
    const { currentUser, loading: lu } = useUserStore()
    const { getDeliveryManStock, stockDeliveryMan, loading } = useStock()
    const { currentParceiro } = useUsers()

    useEffect(() => {
        if (currentParceiro?.id) getDeliveryManStock(currentParceiro?.deliveryMan?.id || '')
    }, [currentParceiro])

    if (loading || lu) return <LogoLoading />

    return (
        <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold">Stock</h1>
                    {/* {!deliveryMen?.nif ? undefined : <div className="text-sm">
                        NIF: <span className="font-semibold">{deliveryMen.nif}</span>
                    </div>} */}
                    <p className="text-sm text-muted-foreground">
                        
                    </p>

                    {/* <div className="text-sm text-muted-foreground sm:max-w-3xl">
                        {deliveryMen?.description}
                    </div> */}
                </div>

                <div className="text-sm">
                </div>

                <div className="text-sm">
                </div>
            </div>

            {/* User KPI */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {/* <StatCard
                        icon={Truck}
                        title='Pendentes'
                        value={pendentes.length}
                        growth={parseFloat(((pendentes.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.5}
                    /> */}
            </div>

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