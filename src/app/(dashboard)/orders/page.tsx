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
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import {
    Plus,
    Search,
    Filter,
    Grid3x3,
    List,
    RefreshCw,
    Download,
    FileText,
    Package,
    ShoppingBag,
    Boxes,
    Calendar,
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
import { useForm } from 'react-hook-form'
import { Form } from '@/components/ui/form'
import { LogoLoading } from '@/components/layout'
import { StatCard } from '@/components/admin/stat-card'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import TransactionsModal from '../finances/components/modalTransactions/modal'
import { setDate } from 'date-fns'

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

export default function OrdersPage() {
    const [search, setSearch] = useState('')
    const [data, setdata] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [dayFilter, setDayFilter] = useState<'today' | 'yesterday' | 'tomorrow' | 'future' | 'nextMonth'>('today')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const { currentStore } = useStore()
    const { openCreateModal, openEditModal, openViewModal, openDeliveryAssignment, loadProducts } = useOrderModal()
    const { fetchOrders, fetchOrdersKPi, setFilters, KPi, isLoading: loading, isRefresh, isSaving, orders, filters, nextCursor, pages } = useOrderStore()

    const p = nextCursor ? 1 : 0
    const pN = ((pages / 6.) + 0.4).toPrecision(1)
    const [cursor, setCursorNext] = useState(filters.page || 0)
    const [page, setPage] = useState(p)

    // Carrega pedidos iniciais
    useEffect(() => {
        if (currentStore?.id) {
            loadProducts(currentStore.id)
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
        if (currentStore?.id) await fetchOrders(currentStore.id, true)
        toast.success('Pedidos atualizados!')
    }

    const handleDelete = async (id: string) => {
        if (confirm('Tem certeza que deseja excluir este pedido?')) {
            // await deleteOrder(id)
            toast.success('Pedido excluído com sucesso!')
        }
    }

    const handleExport = () => {
        toast.success('Exportação iniciada!')
    }

    if (isSaving) return <LogoLoading />

    return (
        <div className="container mx-auto py-6 space-y-6 sm:px-6 mb-20">
            {/* Header */}
            <>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-1">
                    <div>
                        <h1 className="text-3xl font-bold bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            Gerir Vendas
                        </h1>
                        <p className="text-muted-foreground mt-1">
                            Gerencie todos os pedidos da sua loja
                        </p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={handleRefresh}
                            disabled={isRefresh}
                        >
                            <RefreshCw className={`h-4 w-4 ${isRefresh ? 'animate-spin' : ''}`} />
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="icon">
                                    <Download className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Exportar</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={handleExport}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    PDF
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleExport}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    Excel
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Button
                            onClick={openCreateModal}
                            className="bg-linear-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Pedido
                        </Button>
                    </div>
                </div>
            </>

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

                <div className="flex flex-wrap gap-4 space-y-4">


                    <div className=" flex gap-2 not-sm:w-[90%] not-sm:ml-1">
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
                    </div>


                    <div className="not-sm:ml-2">
                        <Input
                            type='date'
                            onChange={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                setdata(e.target.value)
                            }}
                        />
                    </div>

                    <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)} className='not-sm:hidden'>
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
            <div className="flex flex-wrap gap-4 not-sm:ml-1">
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

            {/* Status Summary Cards */}
            <div className="sm:grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 not-sm:hidden">
                {KPi?.ordersByStatus.map((ordersByState) => (
                    <Button
                        key={ordersByState.status}
                        variant="outline"
                        className={cn(
                            "h-auto py-2 px-3 justify-start hover:bg-accent",
                            ordersByState.status === statusFilter && "ring-2 ring-primary bg-accent"
                        )}
                        onClick={() => setStatusFilter(ordersByState.status)}
                    >
                        <Badge
                            variant="secondary"
                            className="mr-2"
                        >
                            {ordersByState._count}
                        </Badge>
                        <span className="text-xs truncate">{ordersByState.status.toUpperCase() === 'EM_ENTREGA' ? 'EM ROTA' : ordersByState.status.toUpperCase()}</span>
                    </Button>
                ))}
            </div>

            {/* Results Info */}
            <div className="flex justify-between items-center text-sm text-muted-foreground not-sm:mx-1">
                <p>
                    Mostrando {filteredOrders.length} {filteredOrders.length === 1 ? 'pedido' : 'pedidos'}
                </p>
                <p>Total: {filteredOrders.reduce((acc, order: any) => acc + order.total, 0).toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}</p>
            </div>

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
                    <p className="text-muted-foreground mb-4">
                        {search || statusFilter !== 'all'
                            ? 'Tente ajustar os filtros'
                            : 'Comece criando seu primeiro pedido'}
                    </p>
                    {!search && statusFilter === 'all' && (
                        <Button onClick={openCreateModal}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Pedido
                        </Button>
                    )}
                </motion.div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-4 mx-1 not-sm:space-y-6">
                    {filteredOrders.map((order: any) => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            variant="grid"
                            onView={() => openViewModal(order)}
                            onEdit={() => openEditModal(order)}
                            onDelete={() => handleDelete(order.id)}
                            onDeliveryAssignment={() => openDeliveryAssignment(order)}
                        />
                    ))}
                </div>
            ) : (
                <div className="space-y-2 not-sm:space-y-6">
                    {filteredOrders.map((order: any) => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            variant="list"
                            onView={() => openViewModal(order)}
                            onEdit={() => openEditModal(order)}
                            onDelete={() => handleDelete(order.id)}
                            onDeliveryAssignment={() => openDeliveryAssignment(order)}
                        />
                    ))}
                </div>
            )}

            {filteredOrders.length != 0 && (
                <>
                    <div className={`flex flex-wrap min-w-full ${'justify-between'} items-center mb-20`}>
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
            <TransactionsModal />
        </div>
    )
}