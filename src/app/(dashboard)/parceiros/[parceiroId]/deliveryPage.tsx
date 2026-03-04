'use client'

import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Eye, FilePen, FileText, Loader2, LockKeyhole, MoreHorizontal, MoreVertical, Search, Truck, UserPen, UserPlus, UserRoundX } from 'lucide-react'
import { useStore, useUsers, useUserStore } from '@/store'
import { LogoLoading } from '@/components/layout'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { useParams } from 'next/navigation'
import { StatCard } from '@/components/admin/stat-card'
import { UserOrderCard } from '../components/userOrderCard'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { useOrderModal } from '@/store/orderModalStore'
import { IUser, OrderWithRelations } from '@/types'


interface props{
    deliveryMen:IUser
}
export const DeliveryPage:React.FC<props>=({deliveryMen})=> {
    
    const { openViewModal } = useOrderModal()
    const [status, setStatus] = useState("ATRIBUIDA")

    const [search, setSearch] = useState('')

    const Entregas = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries || []
    }, [])

    const pendentes = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries?.filter(e => e.status === 'ATRIBUIDA' || e.status === 'EM_ENTREGA') || []
    }, [])

    const entreges = useMemo(() => {
        return deliveryMen?.deliveryMan?.deliveries?.filter(e => e.status === 'ENTREGUE') || []
    }, [])

    const statusType = new Set(
        Entregas.flatMap(e => e.status || [])
    )

    const filteredOrders = Entregas?.filter((u) => {
        if (status === 'ATRIBUIDA') {
            if (u.status != 'EM_ENTREGA' && u.status != 'ENTREGUE') return u
        } else if (u.status === status) { return u }
    }
        //  && (u.name.toLowerCase().includes(search.toLowerCase()) ||
        // u.email.toLowerCase().includes(search.toLowerCase()))
    )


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
            <div className="grid sm:grid-cols-3 gap-6">
                {deliveryMen?.role === 'DELIVERY' && (<>
                    <StatCard
                        icon={Truck}
                        title='Entregas'
                        value={Entregas.length}
                        growth={parseFloat(((entreges.length / Entregas.length) * 100).toFixed(2))}
                        delay={0.5}
                    />

                    <StatCard
                        icon={Truck}
                        title='Pendentes'
                        value={pendentes.length}
                        growth={parseFloat(((pendentes.length / Entregas.length) * 100).toFixed(2))}
                        delay={0.5}
                    />

                    <StatCard
                        icon={Truck}
                        title='Finalizadas'
                        value={entreges.length}
                        growth={parseFloat(((entreges.length / Entregas.length) * 100).toFixed(2))}
                        delay={0.5}
                    />
                </>)}
            </div>

            {/* Filtros e pesquisa */}
            {/* <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex w-full gap-2 items-center">
                    <Search />
                    <Input
                        placeholder="Buscar por nome ou email"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1"
                    />
                </div>

                <Button onClick={(e) => {
                    e.stopPropagation()
                    e.preventDefault()
                    OpenModal('create')
                }} size="sm">
                    Novo <UserPlus />
                </Button>
            </div> */}

            <Tabs defaultValue={status} onValueChange={setStatus}>
                <TabsList className='w-full grid grid-cols-3'>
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
            </Tabs>
            <OrderModal />
        </div>
    )
}