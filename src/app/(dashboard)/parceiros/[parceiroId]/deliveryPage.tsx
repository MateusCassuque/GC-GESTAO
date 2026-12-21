'use client'

import { Grid3X3, List, Plus, Truck, } from 'lucide-react'
import { StatCard } from '@/components/admin/stat-card'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { UserOrderCard } from '../components/userOrderCard'
import { useOrderModal } from '@/store/orderModalStore'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { IUser, OrderWithRelations } from '@/types'
import { useOrderStore, useStock, useUserStore } from '@/store'
import { DeliveryStockModal } from '../../deliveryStock/components/deliveryStockModal'
import { DeliveryStockCard } from '../../deliveryStock/components/DeliveryCard'
import { useDeliveryStock } from '@/store/stock/useDeliveryStockModal'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

import { useEffect, useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import {
    Search,
    Filter,
    Grid3x3,
    Calendar,
} from 'lucide-react'
import { OrderStatus } from '@prisma/client'

const statusFilterOptions = [
    { value: 'all', label: 'Todos os status' },
    { value: 'PENDENTE', label: 'Pendente' },
    { value: 'CONFIRMADA', label: 'Confirmada' },
    { value: 'EM_PREPARACAO', label: 'Em Preparação' },
    { value: 'PRONTA', label: 'Pronta' },
    { value: 'EM_ENTREGA', label: 'Em Rota' },
    { value: 'ENTREGUE', label: 'Entregue' },
    { value: 'CANCELADA', label: 'Cancelada' },
]


interface props {
    deliveryMen: IUser
}

export const DeliveryPage: React.FC<props> = ({ deliveryMen }) => {
    const { openViewModal } = useOrderModal()
    const { currentUser } = useUserStore()
    const owner = currentUser?.id === deliveryMen.id
    const [mode, setMode] = useState(owner ? 'grid' : 'list')
    const { getDeliveryManStock, stockDeliveryMan, getDeliveryManKPI, deliveryStockkpi } = useStock()
    const { OpenModal } = useDeliveryStock()


    const [data, setdata] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [dayFilter, setDayFilter] = useState<'today' | 'yesterday' | 'tomorrow' | 'future' | 'nextMonth'>('today')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const { fetchOrders, fetchOrdersKPi, setFilters, KPi, isLoading: loading, isRefresh, isSaving, orders, filters, nextCursor, pages } = useOrderStore()

    const p = nextCursor ? 1 : 0
    const pN = ((pages / 6.) + 0.4).toPrecision(1)
    const [cursor, setCursorNext] = useState(filters.page || 0)
    const [page, setPage] = useState(p)

    // Carrega pedidos iniciais
    useEffect(() => {
        if (currentUser?.id) {
            // fetchOrders(currentStore.id)
        }
    }, [currentUser])


    // Aplica filtros quando mudam
    useEffect(() => {
        setFilters({ status: statusFilter === 'all' ? 'all' as OrderStatus : statusFilter as OrderStatus })
        setFilters({ deliveredAt: data })
        cursor != 1 ? setFilters({ page: cursor }) : setFilters({ page: undefined })

        // if (currentStore?.id) fetchOrders(currentStore.id)
    }, [statusFilter, fetchOrders, data, cursor])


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
        if (deliveryMen.deliveryMan?.id && !owner) {
            getDeliveryManKPI(deliveryMen.deliveryMan.id)
            getDeliveryManStock(deliveryMen.deliveryMan.id)
        }
    }, [deliveryMen])


    useEffect(() => {
        if (deliveryMen.deliveryMan?.id) {
            getDeliveryManKPI(deliveryMen.deliveryMan.id)
        }
    }, [deliveryMen])

    return (
        <div className="mx-auto max-w-7xl space-y-6">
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
                        title='Encomendas'
                        value={Entregas.length}
                        delay={0.1}
                    />

                    <StatCard
                        icon={Truck}
                        title='Finalizadas'
                        value={entreges.length}
                        growth={parseFloat(((entreges.length / Entregas.length) * 100).toFixed(2)) || 0}
                        delay={0.2}
                    />

                    <StatCard
                        icon={Truck}
                        title='Pendentes'
                        value={pendentes.length}
                        delay={0.3}
                    />

                    <StatCard
                        icon={Truck}
                        title='Total Em stock'
                        value={deliveryStockkpi?.totalUnidades}
                        delay={0.4}
                    />

                    <StatCard
                        icon={Truck}
                        title='Total Vendido'
                        value={deliveryStockkpi?.deliverySalles}
                        description={<p className='text-sm text-muted-foreground p-2'>{formatCurrency(deliveryStockkpi?.deliverySallesValue || 0)}</p>}
                        delay={0.5}
                    />

                    <StatCard
                        icon={Truck}
                        title='Facturamento Total'
                        value={formatCurrency(deliveryStockkpi?.totalFacturado || 0)}
                        delay={0.6}
                        mode='success'
                    />

                    <StatCard
                        icon={Truck}
                        title='Total a Receber'
                        value={formatCurrency(deliveryStockkpi?.totalPendente || 0)}
                        delay={0.7}
                        mode='panding'
                    />

                    <StatCard
                        icon={Truck}
                        title='Valores Total em Stock'
                        value={formatCurrency(deliveryStockkpi?.totalConsigned || 0)}
                        delay={0.8}
                    />

                </>)}
            </div>
            {/* {JSON.stringify(deliveryStockkpi)} */}
            <>

                {!owner ? <Tabs defaultValue={mode} onValueChange={setMode}>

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
                    : null}

                {mode === 'grid'
                    ? <>
                        {/* Filters Bar */}
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1 flex items-center gap-2 bg-muted/30 rounded-lg p-1 not-sm:my-5">
                                <Search className="h-4 w-4 text-muted-foreground ml-2" />
                                <Input
                                    placeholder="Buscar por ID, cliente ou telefone..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-3 space-y-0">


                                <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                                    <Select onValueChange={e => { setdata(e); setDayFilter(data as "today" | "yesterday" | "tomorrow" | "future" | "nextMonth") }}>
                                        <SelectTrigger className="w-full min-w-0 sm:w-[150px]">
                                            <Calendar className="h-4 w-4 mr-2" />
                                            <SelectValue placeholder="Período" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Todos</SelectItem>
                                            <SelectItem value="today">Hoje</SelectItem>
                                            <SelectItem value="week">Esta semana</SelectItem>
                                            <SelectItem value="month">Este mês</SelectItem>
                                        </SelectContent>
                                    </Select>

                                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                                        <SelectTrigger className="w-full min-w-0 sm:w-[180px]">
                                            <Filter className="h-4 w-4 mr-2" />
                                            <SelectValue placeholder="Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {statusFilterOptions.map((option) => (
                                                <SelectItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>


                                <div className="">
                                    <Input
                                        type='date'
                                        className="w-full min-w-0 sm:w-auto"
                                        onChange={(e) => {
                                            e.stopPropagation()
                                            e.preventDefault()
                                            setdata(e.target.value)
                                        }}
                                    />
                                </div>

                                <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'list')}>
                                    <TabsList>
                                        <TabsTrigger value="grid">
                                            <Grid3x3 className="h-4 w-4" />
                                        </TabsTrigger>
                                        <TabsTrigger value="list">
                                            <List className="h-4 w-4" />
                                        </TabsTrigger>
                                    </TabsList>
                                </Tabs>
                            </div>


                        </div>

                        {/* Buttons filters */}
                        <div className="flex flex-wrap gap-4">
                            <Button size={'sm'} variant={dayFilter === 'yesterday' ? 'default' : 'outline'} onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setDayFilter('yesterday')
                                setdata('yesterday')
                            }}>Ontem</Button>

                            <Button size={'sm'} variant={dayFilter === 'today' ? 'default' : 'outline'} onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setdata('today')
                                setDayFilter('today')
                            }}>Hoje</Button>

                            <Button size={'sm'} variant={dayFilter === 'tomorrow' ? 'default' : 'outline'} onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setDayFilter('tomorrow')
                                setdata('tomorrow')
                            }}>Amanhã</Button>

                            <Button size={'sm'} variant={dayFilter === 'future' ? 'default' : 'outline'} onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setDayFilter('future')
                                setdata('future')
                            }}>Esta Semana</Button>

                            <Button size={'sm'} variant={dayFilter === 'nextMonth' ? 'default' : 'outline'} onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                setDayFilter('nextMonth')
                                setdata('nextMonth')
                            }}>Esta Mês</Button>
                        </div>

                        {/* Results Info */}
                        <div className="flex justify-between items-center text-sm text-muted-foreground">
                            <p>
                                Mostrando {filteredOrders.length} {filteredOrders.length === 1 ? 'pedido' : 'pedidos'}
                            </p>
                        </div>

                        {[...statusType].length ? <Tabs defaultValue={status} onValueChange={setStatus}>
                            <TabsList className=''>
                                {[...statusType].map(e => (
                                    <TabsTrigger key={e} value={e}>{e}</TabsTrigger>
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
        </div>
    )
}