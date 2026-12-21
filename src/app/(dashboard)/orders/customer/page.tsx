'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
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
    Filter,
    RefreshCw,
    Package,
    Calendar,
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useOrderStore, useUserStore } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderStatus } from '@prisma/client'
import { LogoLoading } from '@/components/layout'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'
import { OrderSkeleton } from '../components/OrderSkeleton'
import { OrderCard } from '../components/OrderCard'
import { OrderModal } from '../components/OrderModal/OrderModal'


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

export default function CustomersOrdersPage() {
    const [data, setdata] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [dayFilter, setDayFilter] = useState<'today' | 'yesterday' | 'tomorrow' | 'future' | 'nextMonth'>('today')
    const { currentUser } = useUserStore()
    const { fetchCustomerOrders, setFilters, ordersByStatus, isLoading: loading, isRefresh, isSaving, orders, filters, nextCursor, pages } = useOrderStore()

    const p = nextCursor ? 1 : 0
    const pN = ((pages / 6.) + 0.4).toPrecision(1)
    const [cursor, setCursorNext] = useState(filters.page || 0)
    const [page, setPage] = useState(p)

    // Carrega pedidos iniciais
    useEffect(() => {
        if (currentUser?.customer?.id) {
            fetchCustomerOrders(currentUser?.customer?.id)
        }
    }, [currentUser])


    // Aplica filtros quando mudam
    useEffect(() => {
        setFilters({ status: statusFilter === 'all' ? 'all' as OrderStatus : statusFilter as OrderStatus })
        setFilters({ deliveredAt: data })
        cursor != 1 ? setFilters({ page: cursor }) : setFilters({ page: undefined })

        if (currentUser?.customer?.id) fetchCustomerOrders(currentUser?.customer?.id)
    }, [statusFilter, fetchCustomerOrders, data, cursor])


    // Filtro de busca local
    const filteredOrders = useMemo(() => {
        return orders
    }, [orders])

    // Contagem por status
    // const statusCounts = useMemo(() => {
    //     const counts: Record<string, number> = {}
    //     orders.forEach((order: any) => {
    //         counts[order.status] = (counts[order.status] || 0) + 1
    //     })
    //     return counts
    // }, [orders])

    const handleRefresh = async () => {
        setFilters({ status: undefined, deliveredAt: undefined })
        setdata('')
        setStatusFilter('')
        setCursorNext(0)

        setCursorNext(0)
        setPage(0)
        if (currentUser?.customer?.id) await fetchCustomerOrders(currentUser?.customer?.id, true)
        toast.success('Pedidos atualizados!')
    }

    if (isSaving) return <LogoLoading />

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={ShoppingBag}
                title="Os Meus Pedidos"
                description="Acompanhe todas as suas compras"
                actions={
                    <>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleRefresh}
                            disabled={isRefresh}
                            aria-label="Actualizar pedidos"
                        >
                            <RefreshCw className={cn('h-4 w-4', isRefresh && 'animate-spin')} />
                        </Button>

                        <DownloadList
                            onCSV={() => { handleExport('csv', 'order', filteredOrders) }}
                            onEXCEL={() => { handleExport('excel', 'order', filteredOrders) }}
                            onPDF={() => { handleExport('pdf', 'order', filteredOrders) }}
                        />
                    </>
                }
            />

            {/* Barra de filtros */}
            <Toolbar>
                <ToolbarGroup>
                    <Select onValueChange={e => { setdata(e); setDayFilter(data as "today" | "yesterday" | "tomorrow" | "future" | "nextMonth") }}>
                        <SelectTrigger className="w-full min-w-0 sm:w-[150px]">
                            <Calendar className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Período" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos</SelectItem>
                            <SelectItem value="today">Hoje</SelectItem>
                            <SelectItem value="week">a Semana</SelectItem>
                            <SelectItem value="month">a um Mês</SelectItem>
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

                    <Input
                        type='date'
                        className="w-full min-w-0 sm:w-[150px]"
                        onChange={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setdata(e.target.value)
                        }}
                    />
                </ToolbarGroup>
            </Toolbar>

            {/* Atalhos de período */}
            <div className="flex flex-wrap gap-2">
                {([
                    ['yesterday', 'Ontem'],
                    ['today', 'Hoje'],
                ] as const).map(([key, label]) => (
                    <Button
                        key={key}
                        size="sm"
                        variant={dayFilter === key ? 'default' : 'outline'}
                        className="rounded-full"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setDayFilter(key)
                            setdata(key)
                        }}
                    >
                        {label}
                    </Button>
                ))}
            </div>

            {/* Resumo por status */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {ordersByStatus?.map((ordersByState) => (
                    <button
                        key={ordersByState.status}
                        type="button"
                        onClick={() => setStatusFilter(ordersByState.status)}
                        className={cn(
                            'rounded-xl border bg-card px-3 py-2.5 text-left transition-all duration-200 hover:border-primary/40 hover:shadow-sm',
                            ordersByState.status === statusFilter && 'border-primary bg-primary/5 ring-1 ring-primary'
                        )}
                    >
                        <span className="block text-lg font-semibold tabular-nums leading-none">
                            {ordersByState._count}
                        </span>
                        <span className="mt-1 block truncate text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                            {ordersByState.status === 'EM_ENTREGA' ? 'Em rota' : ordersByState.status.replace('_', ' ').toLowerCase()}
                        </span>
                    </button>
                ))}
            </div>

            {/* Resultados */}
            <p className="text-sm text-muted-foreground">
                {filteredOrders.length} {filteredOrders.length === 1 ? 'pedido encontrado' : 'pedidos encontrados'}
            </p>

            {/* Orders Grid/List */}
            {loading ? (
                <OrderSkeleton />
            ) : filteredOrders.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                >
                    <div className="bg-muted/30 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Package className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">Nenhum pedido encontrado</h3>
                </motion.div>
            ) : (
                <div className="space-y-2 not-sm:space-y-6">
                    {filteredOrders.map((order) => (
                        <OrderCard
                            isCustomer
                            key={order.id}
                            order={order}
                            variant="list"
                            onView={() => { }}
                            onEdit={() => { }}
                            onDelete={() => { }}
                            onDeliveryAssignment={() => { }}
                        />
                    ))}
                </div>
            )}

            {filteredOrders.length != 0 && (
                <>
                    <div className="flex min-w-full flex-wrap items-center justify-between gap-3">
                        <div className="">
                            {(cursor > 1) ? <Button variant={'outline'} size={'sm'} key={'back'} onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setCursorNext((cursor || 1) - 1)
                                setPage(page - 1)
                            }}>
                                <ArrowLeft />
                                {/* Voltar */}
                            </Button> : null}
                        </div>

                        {nextCursor || page ? <p className='text-muted-foreground text-sm'>{`página ${page} de ${pN}`}</p> : null}

                        <div className="">
                            {(page || nextCursor) && (page < parseInt(pN)) ? <Button key={'next'} variant={'outline'} size={'sm'} onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setPage(page ? page + 1 : 2)
                                setCursorNext(cursor == 0 ? 2 : cursor + 1)
                            }}>
                                {/* Proxímo */}
                                <ArrowRight />
                            </Button> : null}
                        </div>
                    </div>
                </>
            )}
            <OrderModal />
        </div>
    )
}