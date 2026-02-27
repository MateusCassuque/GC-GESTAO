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
    ShoppingCart,
} from 'lucide-react'
import { toast } from 'sonner'
import { cn, formatCurrency } from '@/lib/utils'
import { OrderSkeleton } from './components/OrderSkeleton'
import { OrderCard } from './components/OrderCard'
import { useOrderStore, useStore, useUserStore } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { OrderModal } from './components/OrderModal/OrderModal'
import { OrderStatus } from '@prisma/client'
import { useForm } from 'react-hook-form'
import { Form } from '@/components/ui/form'
import { LogoLoading } from '@/components/layout'
import { StatCard } from '@/components/admin/stat-card'
import { StarIcon } from '@heroicons/react/20/solid'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const statusFilterOptions = [
    { value: 'all', label: 'Todos os status' },
    { value: 'PENDENTE', label: 'Pendente' },
    { value: 'CONFIRMADA', label: 'Confirmada' },
    { value: 'EM_PREPARACAO', label: 'Em Preparação' },
    { value: 'PRONTA', label: 'Pronta' },
    { value: 'EM_ENTREGA', label: 'Em Entrega' },
    { value: 'ENTREGUE', label: 'Entregue' },
    { value: 'CANCELADA', label: 'Cancelada' },
]

export default function OrdersPage() {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('all')
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
    const { currentStore } = useStore()
    const { openCreateModal, openEditModal, openViewModal, openDeliveryAssignment, loadProducts, products } = useOrderModal()
    const { fetchOrders, fetchOrdersKPi, KPi, isLoading: loading, isRefresh, isSaving, orders, setFilters, } = useOrderStore()
    const [top, setTOp] = useState<{ name: string, quantity: number }[]>()

    const form = useForm({
        defaultValues: {
            startDate: '',
            endDate: ''
        }
    })

    // const startDate = form.watch('startDate')
    // const endDate = form.watch('endDate')

    // Carrega pedidos iniciais
    useEffect(() => {
        if (currentStore?.id) {
            loadProducts(currentStore.id)
            fetchOrdersKPi(currentStore.id)
            fetchOrders(currentStore.id)
        }
    }, [currentStore])

    useEffect(() => {
        const newtTop = KPi?.topProducts.map(topP => {
            const proName = products.find(e => e.id === topP.productId)?.name

            return {
                name: proName || '',
                quantity: topP._sum.quantity
            }
        })

        setTOp(newtTop)
    }, [products])


    // Aplica filtros quando mudam
    useEffect(() => {
        setFilters({ status: statusFilter === 'all' ? undefined : statusFilter as OrderStatus })
        // setFilters({ dateFrom: new Date(startDate) })
        // setFilters({ dateTo: statusFilter === 'all' ? undefined : endDate })
        if (currentStore?.id) fetchOrders(currentStore.id)
    }, [statusFilter, fetchOrders])

    // Filtro de busca local
    const filteredOrders = useMemo(() => {
        return orders.filter((order: any) =>
            order.id.toLowerCase().includes(search.toLowerCase()) ||
            order.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
            order.customer?.telefone?.includes(search)
        )
    }, [orders, search])

    // Contagem por status
    const statusCounts = useMemo(() => {
        const counts: Record<string, number> = {}
        orders.forEach((order: any) => {
            counts[order.status] = (counts[order.status] || 0) + 1
        })
        return counts
    }, [orders])

    const handleRefresh = async () => {
        setFilters({ status: undefined, dateFrom: undefined, dateTo: undefined })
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
        <div className="container mx-auto py-6 space-y-6 px-4 mb-20">
            {/* Header */}
            <>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            Pedidos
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

                <div className="grid sm:grid-cols-2 gap-2">
                    {/* <StatCard
                        key={'PV'}
                        icon={StarIcon}
                        title='Produtos mais Vendidos'
                        // value={KPi?.totalStock || ''}
                        delay={0.1}
                        description={(
                            <>
                                {top?.map((e, i) => (
                                    <div className="flex gap-1 space-y-1">
                                        <Badge className='rounded-full'>{i + 1}º</Badge>
                                        <p>
                                            {e.name} - {e.quantity}
                                        </p>

                                    </div>
                                ))}
                            </>
                        )}
                    // mode=''
                    /> */}


                    <div className="h-64 w-full my-4">
                        <h3 className='text-muted-foreground font-medium'>Top 3 - Produtos mais Vendidos</h3>
                        <ResponsiveContainer>
                            <BarChart data={top}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="quantity" className='text-primary' fill='currentColor' radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="sm:p-6 sm:gap-6 space-y-4 sm:flex">
                        <StatCard
                            icon={ShoppingBag}
                            title='Total de Pedidos'
                            value={KPi?.totalOrders || ''}
                            delay={0.1}
                            key={'tO'}
                        // mode=''
                        />

                        <StatCard
                            icon={Boxes}
                            title='Pedido Médio'
                            value={formatCurrency(KPi?.averageTicket || 0)}
                            delay={0.1}
                            key={'OM'}
                            mode='info'
                        />
                    </div>


                    


                    {/* <StatCard
                        icon={ArrowDown}
                        title='Produtos com Stock Baixo'
                        value={KPi?.lowStockProducts || ''}
                        delay={0.1}
                        key={'stpSL'}
                        mode='error'
                    /> */}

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

                    {/* <Select value={dateFilter} onValueChange={setDateFilter}>
                        <SelectTrigger className="w-37.5">
                            <Calendar className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Período" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos</SelectItem>
                            <SelectItem value="today">Hoje</SelectItem>
                            <SelectItem value="week">Esta semana</SelectItem>
                            <SelectItem value="month">Este mês</SelectItem>
                        </SelectContent>
                    </Select> */}

                    <Form {...form}>
                        <form className='flex gap-2 items-start -mt-4'>
                            {/* <div className="flex flex-col gap-1">
                                <Label className='not-sm:text-xs'>Data do Pedido</Label>
                                <div className="relative">
                                    <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        {...form.register('startDate')}
                                        type="date"
                                        className="pl-9"
                                    // {...field}
                                    // onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </div>
                            </div> */}

                            {/* <div className="flex flex-col gap-1">
                                <Label className='not-sm:text-xs'>Data da Entrega</Label>
                                <div className="relative">
                                    <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        {...form.register('endDate')}
                                        type="date"
                                        className="pl-9"
                                        placeholder="Data da Entrega"
                                    // {...field}
                                    // onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </div>
                            </div> */}

                        </form>
                    </Form>

                    {/* <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
                        <SelectTrigger className="w-37.5">
                            <ArrowUpDown className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Ordenar" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="date">Data</SelectItem>
                            <SelectItem value="total">Total</SelectItem>
                            <SelectItem value="status">Status</SelectItem>
                        </SelectContent>
                    </Select> */}

                    <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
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
                        <span className="text-xs truncate">{ordersByState.status.toUpperCase()}</span>
                    </Button>
                ))}
            </div>

            {/* Results Info */}
            <div className="flex justify-between items-center text-sm text-muted-foreground">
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                <div className="space-y-2">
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
            <OrderModal />
        </div>
    )
}