'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Plus,
    Search,
    Filter,
    Grid3x3,
    List,
    RefreshCw,
    Package,
    Calendar,
    ShoppingBag,
    ArrowLeft,
    ArrowRight,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn, formatCurrency } from '@/lib/utils'
import { OrderSkeleton } from './components/OrderSkeleton'
import { OrderCard } from './components/OrderCard'
import { useOrderStore, useStore } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderModal } from './components/OrderModal/OrderModal'
import { OrderStatus } from '@prisma/client'
import { LogoLoading } from '@/components/layout'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import TransactionsModal from '../finances/components/modalTransactions/modal'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'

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

const periodShortcuts = [
    ['yesterday', 'Ontem'],
    ['today', 'Hoje'],
    ['tomorrow', 'Amanhã'],
    ['future', 'Esta Semana'],
    ['nextMonth', 'Este Mês'],
] as const

const statusTone: Record<string, string> = {
    PENDENTE: 'bg-amber-500',
    CONFIRMADA: 'bg-sky-500',
    EM_PREPARACAO: 'bg-violet-500',
    PRONTA: 'bg-emerald-500',
    EM_ENTREGA: 'bg-orange-500',
    ENTREGUE: 'bg-primary',
    CANCELADA: 'bg-red-500',
}

export default function OrdersPage() {
    const [search, setSearch] = useState('')
    const [data, setdata] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [dayFilter, setDayFilter] = useState<'today' | 'yesterday' | 'tomorrow' | 'future' | 'nextMonth'>('today')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const { currentStore } = useStore()
    const { openCreateModal, openEditModal, openViewModal, openDeliveryAssignment, loadProducts, loadDeliverys } = useOrderModal()
    const { fetchOrders, fetchOrdersKPi, setFilters, KPi, isLoading: loading, isRefresh, isSaving, orders, filters, nextCursor, pages } = useOrderStore()

    const p = nextCursor ? 1 : 0
    const pN = ((pages / 6.) + 0.4).toPrecision(1)
    const [cursor, setCursorNext] = useState(filters.page || 0)
    const [page, setPage] = useState(p)

    // Carrega pedidos iniciais
    useEffect(() => {
        if (currentStore?.id) {
            loadProducts(currentStore.id)
            loadDeliverys(currentStore.id)
            fetchOrdersKPi(currentStore.id)
            fetchOrders(currentStore.id)
        }
    }, [currentStore])


    // Aplica filtros quando mudam
    useEffect(() => {
        setFilters({ status: statusFilter === 'all' ? 'all' as OrderStatus : statusFilter as OrderStatus })
        setFilters({ deliveredAt: data })
        cursor != 1 ? setFilters({ page: cursor }) : setFilters({ page: undefined })

        if (currentStore?.id) fetchOrders(currentStore.id)
    }, [statusFilter, fetchOrders, data, cursor])


    // Filtro de busca local
    const filteredOrders = useMemo(() => {
        return orders.filter((order: any) =>
            order.id.toLowerCase().includes(search.toLowerCase()) ||
            order.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
            order.customer?.telefone?.includes(search)
        )
    }, [orders, search])

    const totalOrders = useMemo(
        () => filteredOrders.reduce((acc, order: any) => acc + order.total, 0),
        [filteredOrders]
    )

    const handleRefresh = async () => {
        setFilters({ status: undefined, deliveredAt: undefined })
        setdata('')
        setStatusFilter('')
        setCursorNext(0)

        setCursorNext(0)
        setPage(0)
        if (currentStore?.id) await fetchOrders(currentStore.id, true)
        toast.success('Pedidos atualizados!')
    }

    if (isSaving) return <LogoLoading />

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={ShoppingBag}
                title="Encomendas"
                description="Acompanhe e gerencie todos os pedidos da sua loja"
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

                        <Button onClick={openCreateModal}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Pedido
                        </Button>
                    </>
                }
            />

            {/* Barra de filtros */}
            <Toolbar>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por ID, cliente ou telefone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                </div>

                <ToolbarGroup>
                    <Select onValueChange={e => { setdata(e); setDayFilter(data as "today" | "yesterday" | "tomorrow" | "future" | "nextMonth") }}>
                        <SelectTrigger className="w-37.5">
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
                        <SelectTrigger className="w-45">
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
                        className="w-37.5"
                        onChange={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setdata(e.target.value)
                        }}
                    />

                    <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
                        <TabsList>
                            <TabsTrigger value="grid" aria-label="Vista em grelha">
                                <Grid3x3 className="h-4 w-4" />
                            </TabsTrigger>
                            <TabsTrigger value="list" aria-label="Vista em lista">
                                <List className="h-4 w-4" />
                            </TabsTrigger>
                        </TabsList>
                    </Tabs>
                </ToolbarGroup>
            </Toolbar>

            {/* Atalhos de período */}
            <div className="flex flex-wrap gap-2">
                {periodShortcuts.map(([key, label]) => (
                    <Button
                        key={key}
                        size="sm"
                        variant={dayFilter === key ? 'default' : 'outline'}
                        className="rounded-full"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setdata(key)
                            setDayFilter(key)
                        }}
                    >
                        {label}
                    </Button>
                ))}
            </div>

            {/* Resumo por status */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
                {KPi?.ordersByStatus?.map((ordersByState) => {
                    const active = ordersByState.status === statusFilter
                    return (
                        <button
                            key={ordersByState.status}
                            type="button"
                            onClick={() => setStatusFilter(ordersByState.status)}
                            className={cn(
                                'group relative overflow-hidden rounded-xl border bg-card px-3 py-3 text-left transition-all duration-200',
                                active
                                    ? 'border-primary/40 bg-primary/[0.05] shadow-[var(--shadow-card)]'
                                    : 'hover:-translate-y-px hover:border-border hover:shadow-sm'
                            )}
                        >
                            <span
                                className={cn(
                                    'absolute inset-y-0 left-0 w-0.5 transition-opacity',
                                    statusTone[ordersByState.status] || 'bg-muted-foreground',
                                    active ? 'opacity-100' : 'opacity-40 group-hover:opacity-70'
                                )}
                            />
                            <span className="block text-xl font-semibold leading-none tabular-nums">
                                {ordersByState._count}
                            </span>
                            <span className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                <span className={cn('size-1.5 rounded-full', statusTone[ordersByState.status] || 'bg-muted-foreground')} />
                                <span className="truncate">
                                    {ordersByState.status === 'EM_ENTREGA' ? 'Em rota' : ordersByState.status.replace('_', ' ').toLowerCase()}
                                </span>
                            </span>
                        </button>
                    )
                })}
            </div>

            {/* Resultados */}
            <div className="flex items-center justify-between gap-3 rounded-xl border bg-card/60 px-4 py-2.5 text-sm backdrop-blur-sm">
                <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground tabular-nums">{filteredOrders.length}</span>{' '}
                    {filteredOrders.length === 1 ? 'pedido encontrado' : 'pedidos encontrados'}
                </p>
                <p className="text-muted-foreground">
                    Total:{' '}
                    <span className="font-semibold text-foreground tabular-nums">{formatCurrency(totalOrders)}</span>
                </p>
            </div>

            {/* Orders Grid/List */}
            {loading ? (
                <OrderSkeleton />
            ) : filteredOrders.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="surface rounded-2xl py-16 text-center"
                >
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 ring-1 ring-primary/10">
                        <Package className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="mb-1 text-lg font-semibold">Nenhum pedido encontrado</h3>
                    <p className="mb-5 text-sm text-muted-foreground">
                        {search || statusFilter !== 'all'
                            ? 'Tente ajustar os filtros de pesquisa'
                            : 'Comece criando o seu primeiro pedido'}
                    </p>
                    {!search && statusFilter === 'all' && (
                        <Button onClick={openCreateModal}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Pedido
                        </Button>
                    )}
                </motion.div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {filteredOrders.map((order: any) => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            variant="grid"
                            onView={() => openViewModal(order)}
                            onEdit={() => openEditModal(order)}
                            onDelete={() => { }}
                            onDeliveryAssignment={() => openDeliveryAssignment(order)}
                        />
                    ))}
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredOrders.map((order: any) => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            variant="list"
                            onView={() => openViewModal(order)}
                            onEdit={() => openEditModal(order)}
                            onDelete={() => { }}
                            onDeliveryAssignment={() => openDeliveryAssignment(order)}
                        />
                    ))}
                </div>
            )}

            {filteredOrders.length != 0 && (
                <div className="flex min-w-full flex-wrap items-center justify-between gap-3">
                    <div>
                        {(cursor > 1) ? <Button variant={'outline'} size={'sm'} key={'back'} onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setCursorNext((cursor || 1) - 1)
                            setPage(page - 1)
                        }}>
                            <ArrowLeft />
                        </Button> : null}
                    </div>

                    {nextCursor || page ? <p className='text-muted-foreground text-sm'>{`página ${page} de ${pN}`}</p> : null}

                    <div>
                        {(page || nextCursor) && (page < parseInt(pN)) ? <Button key={'next'} variant={'outline'} size={'sm'} onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setPage(page ? page + 1 : 2)
                            setCursorNext(cursor == 0 ? 2 : cursor + 1)
                        }}>
                            <ArrowRight />
                        </Button> : null}
                    </div>
                </div>
            )}
            <OrderModal />
            <TransactionsModal />
        </div>
    )
}
