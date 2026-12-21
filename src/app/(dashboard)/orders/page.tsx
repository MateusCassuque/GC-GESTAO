'use client'

import { useEffect, useMemo, useState } from 'react'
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
    ChevronLeft,
    ChevronRight,
    X,
} from 'lucide-react'
import { toast } from 'sonner'
import { formatCurrency } from '@/lib/utils'
import { OrderSkeleton } from './components/OrderSkeleton'
import { OrderCard } from './components/OrderCard'
import { OrdersOverview, ORDER_STATUS_META } from './components/orders-overview'
import { useOrderStore, useStore } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderModal } from './components/OrderModal/OrderModal'
import { OrderStatus } from '@prisma/client'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import { SectionCard } from '@/components/layout/SectionCard'
import TransactionsModal from '../finances/components/modalTransactions/modal'
import { DownloadList } from '@/components/shared/download'
import { handleExport } from '@/hooks/export'

// Deve coincidir com ORDERS_PAGE_SIZE em src/db/order/index.ts
const PAGE_SIZE = 6

const statusFilterOptions: { value: OrderStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos os status' },
    ...(Object.keys(ORDER_STATUS_META) as OrderStatus[]).map(status => ({
        value: status,
        label: ORDER_STATUS_META[status].label,
    })),
]

const periodOptions = [
    { value: 'today', label: 'Hoje' },
    { value: 'yesterday', label: 'Ontem' },
    { value: 'tomorrow', label: 'Amanhã' },
    { value: 'week', label: 'Esta semana' },
    { value: 'month', label: 'Este mês' },
    { value: 'future', label: 'Próximos 7 dias' },
    { value: 'nextMonth', label: 'Próximos 30 dias' },
    { value: 'all', label: 'Todos os períodos' },
]

const periodShortcuts = [
    ['today', 'Hoje'],
    ['yesterday', 'Ontem'],
    ['tomorrow', 'Amanhã'],
    ['week', 'Esta semana'],
    ['month', 'Este mês'],
    ['all', 'Todos'],
] as const

const isPresetPeriod = (value: string) => periodOptions.some(option => option.value === value)

const formatCustomDate = (value: string) => {
    const [year, month, day] = value.split('-')
    return day && month && year ? `${day}/${month}/${year}` : value
}

export default function OrdersPage() {
    const [search, setSearch] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')
    const [deliveredAt, setDeliveredAt] = useState('today')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const [page, setPage] = useState(1)

    const { currentStore } = useStore()
    const storeId = currentStore?.id
    const { openCreateModal, openEditModal, openViewModal, openDeliveryAssignment, loadProducts, loadDeliverys } = useOrderModal()
    const {
        fetchOrders,
        fetchOrdersKPi,
        setFilters,
        isLoading: loading,
        isRefresh,
        orders,
        pages: totalResults,
    } = useOrderStore()

    // Pesquisa com debounce (a filtragem é feita no servidor)
    useEffect(() => {
        const timeout = setTimeout(() => {
            setDebouncedSearch(search.trim())
            setPage(1)
        }, 350)
        return () => clearTimeout(timeout)
    }, [search])

    // Carrega dados auxiliares e indicadores ao trocar de loja
    useEffect(() => {
        if (!storeId) return
        loadProducts(storeId)
        loadDeliverys(storeId)
        fetchOrdersKPi(storeId)
    }, [storeId, loadProducts, loadDeliverys, fetchOrdersKPi])

    // Volta à primeira página ao trocar de loja
    useEffect(() => {
        setPage(1)
    }, [storeId])

    // Aplica filtros e carrega pedidos
    useEffect(() => {
        if (!storeId) return
        setFilters({
            status: statusFilter,
            deliveredAt: deliveredAt || undefined,
            search: debouncedSearch || undefined,
            page: page > 1 ? page : undefined,
            nextCursor: undefined,
        })
        fetchOrders(storeId)
    }, [storeId, statusFilter, deliveredAt, debouncedSearch, page, setFilters, fetchOrders])

    const totalPages = Math.max(1, Math.ceil(totalResults / PAGE_SIZE))
    const currentPage = Math.min(page, totalPages)

    // Corrige a página se o total encolher (ex.: depois de cancelar/entregar)
    useEffect(() => {
        if (page > totalPages) setPage(totalPages)
    }, [page, totalPages])

    const pageTotal = useMemo(
        () => orders.reduce((acc, order) => acc + (order.total || 0), 0),
        [orders]
    )

    const hasActiveFilters =
        !!search.trim() || statusFilter !== 'all' || deliveredAt !== 'today'

    const startIndex = (currentPage - 1) * PAGE_SIZE
    const endIndex = Math.min(startIndex + orders.length, totalResults)

    const clearFilters = () => {
        setSearch('')
        setDebouncedSearch('')
        setStatusFilter('all')
        setDeliveredAt('today')
        setPage(1)
    }

    const handlePeriodChange = (value: string) => {
        setDeliveredAt(value)
        setPage(1)
    }

    const handleDateChange = (value: string) => {
        setDeliveredAt(value || 'today')
        setPage(1)
    }

    const handleStatusChange = (value: OrderStatus | 'all') => {
        setStatusFilter(value)
        setPage(1)
    }

    const handleRefresh = async () => {
        if (!storeId) return
        await Promise.all([fetchOrders(storeId, true), fetchOrdersKPi(storeId)])
        toast.success('Pedidos actualizados!')
    }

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
                            title="Actualizar pedidos"
                        >
                            <RefreshCw className={isRefresh ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} />
                        </Button>

                        <DownloadList
                            onCSV={() => { handleExport('csv', 'order', orders) }}
                            onEXCEL={() => { handleExport('excel', 'order', orders) }}
                            onPDF={() => { handleExport('pdf', 'order', orders) }}
                        />

                        <Button onClick={openCreateModal}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Pedido
                        </Button>
                    </>
                }
            />

            {/* Indicadores e filtro rápido por estado */}
            <OrdersOverview
                selectedStatus={statusFilter}
                onSelectStatus={handleStatusChange}
            />

            {/* Barra de filtros */}
            <Toolbar>
                <div className="relative flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por ID, cliente, telefone ou produto..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 pr-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    {search ? (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('')
                                setDebouncedSearch('')
                            }}
                            aria-label="Limpar pesquisa"
                            className="absolute right-2.5 flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    ) : null}
                </div>

                <ToolbarGroup className="w-full lg:w-auto">
                    <Select value={deliveredAt} onValueChange={handlePeriodChange}>
                        <SelectTrigger className="w-full min-w-0 sm:w-[170px]" aria-label="Período">
                            <Calendar className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                            <SelectValue placeholder="Período" />
                        </SelectTrigger>
                        <SelectContent>
                            {periodOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                            {!isPresetPeriod(deliveredAt) ? (
                                <SelectItem value={deliveredAt}>
                                    {formatCustomDate(deliveredAt)}
                                </SelectItem>
                            ) : null}
                        </SelectContent>
                    </Select>

                    <Select value={statusFilter} onValueChange={(value) => handleStatusChange(value as OrderStatus | 'all')}>
                        <SelectTrigger className="w-full min-w-0 sm:w-[190px]" aria-label="Status do pedido">
                            <Filter className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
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
                        type="date"
                        aria-label="Data do pedido"
                        className="w-full min-w-0 sm:w-[150px]"
                        value={isPresetPeriod(deliveredAt) ? '' : deliveredAt}
                        onChange={(e) => handleDateChange(e.target.value)}
                    />

                    <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'grid' | 'list')}>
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
            <div className="-mt-1 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">Período:</span>
                {periodShortcuts.map(([key, label]) => (
                    <Button
                        key={key}
                        size="sm"
                        variant={deliveredAt === key ? 'default' : 'outline'}
                        className="h-7 rounded-full px-3 text-xs"
                        aria-pressed={deliveredAt === key}
                        onClick={() => handlePeriodChange(key)}
                    >
                        {label}
                    </Button>
                ))}
            </div>

            {/* Lista de pedidos */}
            <SectionCard
                title="Pedidos"
                description={
                    hasActiveFilters
                        ? `${totalResults} ${totalResults === 1 ? 'pedido corresponde' : 'pedidos correspondem'} aos filtros`
                        : `${totalResults} ${totalResults === 1 ? 'pedido no período' : 'pedidos no período'}`
                }
                icon={Package}
                actions={
                    hasActiveFilters ? (
                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                            <X className="size-3.5" />
                            Limpar filtros
                        </Button>
                    ) : undefined
                }
                flush
            >
                <div className="p-4 sm:p-5">
                    {loading ? (
                        <OrderSkeleton variant={viewMode} />
                    ) : orders.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="py-14 text-center"
                        >
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 via-primary/8 to-transparent text-primary ring-1 ring-primary/15">
                                <Package className="h-7 w-7" />
                            </div>
                            <h3 className="mb-1 text-lg font-semibold">Nenhum pedido encontrado</h3>
                            <p className="mx-auto mb-5 max-w-sm text-sm text-muted-foreground">
                                {hasActiveFilters
                                    ? 'Tente ajustar os filtros de pesquisa ou escolher outro período.'
                                    : 'Ainda não há pedidos registados. Comece criando o primeiro pedido.'}
                            </p>
                            {hasActiveFilters ? (
                                <Button variant="outline" onClick={clearFilters}>
                                    <X className="mr-2 h-4 w-4" />
                                    Limpar filtros
                                </Button>
                            ) : (
                                <Button onClick={openCreateModal}>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Novo Pedido
                                </Button>
                            )}
                        </motion.div>
                    ) : viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {orders.map((order) => (
                                <OrderCard
                                    key={order.id}
                                    order={order}
                                    variant="grid"
                                    onView={() => openViewModal(order)}
                                    onEdit={() => openEditModal(order)}
                                    onDeliveryAssignment={() => openDeliveryAssignment(order)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {orders.map((order) => (
                                <OrderCard
                                    key={order.id}
                                    order={order}
                                    variant="list"
                                    onView={() => openViewModal(order)}
                                    onEdit={() => openEditModal(order)}
                                    onDeliveryAssignment={() => openDeliveryAssignment(order)}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Paginação */}
                {!loading && orders.length > 0 ? (
                    <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-muted-foreground">
                            A mostrar{' '}
                            <strong className="font-medium text-foreground tabular-nums">{startIndex + 1}–{endIndex}</strong>{' '}
                            de <strong className="font-medium text-foreground tabular-nums">{totalResults}</strong>{' '}
                            {totalResults === 1 ? 'pedido' : 'pedidos'}
                            <span className="mx-1.5 text-border">|</span>
                            Total nesta página:{' '}
                            <strong className="font-medium text-foreground tabular-nums">{formatCurrency(pageTotal)}</strong>
                        </p>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8"
                                onClick={() => setPage(prev => Math.max(1, Math.min(prev, totalPages) - 1))}
                                disabled={currentPage <= 1}
                            >
                                <ChevronLeft className="size-4" />
                                Anterior
                            </Button>

                            <span className="min-w-16 text-center text-xs text-muted-foreground tabular-nums">
                                {currentPage} / {totalPages}
                            </span>

                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8"
                                onClick={() => setPage(prev => Math.min(totalPages, Math.min(prev, totalPages) + 1))}
                                disabled={currentPage >= totalPages}
                            >
                                Próximo
                                <ChevronRight className="size-4" />
                            </Button>
                        </div>
                    </div>
                ) : null}
            </SectionCard>

            <OrderModal />
            <TransactionsModal />
        </div>
    )
}
