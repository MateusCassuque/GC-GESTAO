'use client'

import { Grid3X3, List, Plus, Truck, } from 'lucide-react'
import { StatCard } from '@/components/admin/stat-card'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { useState, useMemo, useEffect } from 'react'
import { UserOrderCard } from '../components/userOrderCard'
import { useOrderModal } from '@/store/orderModalStore'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { IUser, OrderWithRelations } from '@/types'
import { useStock, useUserStore } from '@/store'
import { DeliveryStockModal } from '../../deliveryStock/components/deliveryStockModal'
import { DeliveryStockCard } from '../../deliveryStock/components/DeliveryCard'
import { useDeliveryStock } from '@/store/stock/useDeliveryStockModal'
import { Button } from '@/components/ui/button'


interface props {
    deliveryMen: IUser
}

export const DeliveryPage: React.FC<props> = ({ deliveryMen }) => {
    const { openViewModal } = useOrderModal()
    const [mode, setMode] = useState('list')
    const { fetchStockDeliveryMan, stockDeliveryMan } = useStock()
    const { OpenModal } = useDeliveryStock()
    const { currentUser } = useUserStore()

    const owner = currentUser?.id === deliveryMen.id

    const [search, setSearch] = useState('')

    const Entregas = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries || []
    }, [])

    const statusType = new Set(
        Entregas.flatMap(e => e.status || [])
    )
    const [status, setStatus] = useState([...statusType][0] as string)


    const pendentes = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries?.filter(e => e.status === 'ATRIBUIDA' || e.status === 'EM_ENTREGA') || []
    }, [])

    const entreges = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries?.filter(e => e.status === 'ENTREGUE') || []
    }, [])


    const filteredOrders = Entregas?.filter((u) => {
        if (status === 'ATRIBUIDA') {
            if (u.status != 'EM_ENTREGA' && u.status != 'ENTREGUE') return u
        } else if (u.status === status) { return u }
    }
        //  && (u.name.toLowerCase().includes(search.toLowerCase()) ||
        // u.email.toLowerCase().includes(search.toLowerCase()))
    )

    useEffect(() => {
        if (deliveryMen.deliveryMan?.id && !owner) fetchStockDeliveryMan(deliveryMen.deliveryMan.id)
    }, [deliveryMen])

    return (
        <div className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto mb-20">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold">{deliveryMen?.name}</h1>
                    {/* {!deliveryMen?.nif ? undefined : <div className="text-sm">
                        NIF: <span className="font-semibold">{deliveryMen.nif}</span>
                    </div>} */}
                    <p className="text-sm text-muted-foreground">
                        Status:
                        <span className="ml-2 font-semibold text-green-600">
                            {deliveryMen?.status.toLowerCase()}
                        </span>
                    </p>

                    {/* <div className="text-sm text-muted-foreground sm:max-w-3xl">
                        {deliveryMen?.description}
                    </div> */}
                </div>

                <div className="text-sm">
                    Telefone: <span className="font-semibold">{deliveryMen?.telefone}</span>
                </div>

                <div className="text-sm">
                    Endereço: <span className="font-semibold">{deliveryMen?.address}</span>
                </div>
            </div>

            {/* User KPI */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {deliveryMen?.role === 'DELIVERY' && (<>
                    <StatCard
                        icon={Truck}
                        title='Entregas'
                        value={Entregas.length}
                        growth={parseFloat(((entreges.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.5}
                    />

                    <StatCard
                        icon={Truck}
                        title='Pendentes'
                        value={pendentes.length}
                        growth={parseFloat(((pendentes.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.5}
                    />
                    {/* <StatCard
                        icon={Truck}
                        title='Pendentes'
                        value={pendentes.length}
                        growth={parseFloat(((pendentes.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.5}
                    /> */}
                    <StatCard
                        icon={Truck}
                        title='Finalizadas'
                        value={entreges.length}
                        growth={parseFloat(((entreges.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.5}
                    />
                </>)}
            </div>

            {!owner ?
                <>

                    <Tabs defaultValue={mode} onValueChange={setMode}>

                        <div className="w-full flex not-sm:items-center  sm:flex-col not-sm:justify-between justify-end">
                            <div className="m-4">
                                <Button
                                    className="w-full"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        e.preventDefault()
                                        OpenModal('ASSIGN', undefined, deliveryMen.deliveryManId)
                                    }}> {'Atribuir'} <Plus /></Button>
                            </div>
                            <div className="sm:w-full sm: justify-end sm:flex">
                                <TabsList className='gap-2'>
                                    <TabsTrigger value={'list'}> <List /> </TabsTrigger>
                                    <TabsTrigger value={'grid'}> <Grid3X3 /> </TabsTrigger>
                                </TabsList>
                            </div>
                        </div>
                    </Tabs>


                    {mode === 'grid'
                        ? <>
                            {[...statusType].length ? <Tabs defaultValue={status} onValueChange={setStatus}>
                                <TabsList className=''>
                                    {[...statusType].map(e => (
                                        <TabsTrigger value={e}>{e}</TabsTrigger>
                                    ))}
                                </TabsList>

                                <TabsContent value={status}>
                                    {filteredOrders.length > 0 ? (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {filteredOrders.map((delivery) => {
                                                const order = delivery.orders?.find((e, k) => k === 0)

                                                if (!order) return null
                                                return (
                                                    <UserOrderCard
                                                        key={order.id}
                                                        order={order}
                                                        onView={() => {
                                                            openViewModal({
                                                                ...order
                                                            } as OrderWithRelations)
                                                        }}
                                                    />
                                                )
                                            })}
                                        </div>
                                    ) : <p>Nenhuma informação disponível</p>}
                                </TabsContent>
                            </Tabs> : undefined}
                        </> : <>
                            {/* <DeliveryStockTable stock={stockDeliveryMan} /> */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {stockDeliveryMan.map((e) => {
                                    return (
                                        <DeliveryStockCard
                                            deliveryManId={deliveryMen.id || ''}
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
                        </>
                    }

                    <OrderModal />
                    <DeliveryStockModal />

                </>
                : undefined}
        </div>
    )
}