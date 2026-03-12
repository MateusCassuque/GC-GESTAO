'use client'

import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ArrowDown, ArrowDown10, BikeIcon, Box, Boxes, ChartArea, ChartColumn, Container, Eye, EyeOff, FilePen, FileText, MoreHorizontal, Search, ShieldClose, ShoppingBag, ShoppingCart, ShoppingCartIcon, Star, Store, Truck, } from 'lucide-react'
import { motion } from 'framer-motion'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { StockTableSkeleton } from './components/StockTableSkeleton'
import { useCategories, useStock, useStore } from '@/store'
import { IProduto } from '@/types'
// import { ProductModal } from './components/modal'
import { Separator } from '@/components/ui/separator'
import { StatCard } from '@/components/admin/stat-card'
import { formatCurrency } from '@/lib/utils'
import StockMovementModal from './components/StockMovementModal'
import { useStockMovement } from '@/store/stock/useStockModal'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ProductTable } from './components/productTable'
import { useDashboardStore } from '@/store/dashboard-store'
import { useMediaQuery } from 'usehooks-ts'
import { ToggleGroup } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroupItem } from '@radix-ui/react-toggle-group'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'



export default function StockPage() {
    const { categories, fetchCategories } = useCategories()
    const { fetchProducts, products } = useStock()
    const { currentStore } = useStore()
    const { KPI, loading } = useDashboardStore()


    const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
    const [lowStockOnly, setLowStockOnly] = useState(false)
    const [search, setSearch] = useState('')
    const [showKpi, setShowKpi] = useState<'show' | 'notShow'>('notShow')

    const media = useMediaQuery('(min-width:769px)')

    const { OpenModal } = useStockMovement()

    const filteredStock = useMemo(() => {
        return products.filter(item => {
            const matchesCategory = (categoryFilter && categoryFilter != ' ') ? item.categoryId === categoryFilter : true
            const matchesLowStock = lowStockOnly ? item.stock <= item.slowStock : true
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
            return matchesCategory && matchesSearch && matchesLowStock
        })
    }, [categoryFilter, lowStockOnly, search, products])


    const handleToggleActive = async (product: any) => {
        const confirm = window.confirm(`Tem certeza que deseja ${product.active ? 'desativar' : 'ativar'} este produto?`)
        if (!confirm) return
        // try {
        //     setLoadingAction(`toggle-${product.id}`)
        //     await toggleProductActive(product.id)
        //     toast.success(`Produto ${product.active ? 'desativado' : 'ativado'}!`)
        //     refreshStock()
        // } catch (err: any) {
        //     toast.error(err.message || 'Erro ao atualizar status')
        // } finally {
        //     setLoadingAction(null)
        // }
    }

    useEffect(() => {
        if (currentStore?.id) {
            fetchCategories(currentStore.id)
            fetchProducts(currentStore.id)
            // fetchKPI(currentStore.id)
        }
    }, [fetchCategories, currentStore])

    useEffect(() => {
        setShowKpi(media ? 'show' : 'notShow')
    }, [media])

    return (
        <div className="p-6 mb-20">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
                <div className="space-y-2 mx-5">
                    <h1 className="text-xl md:text-2xl font-bold">
                        📦 Gestão de Stock
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Controle e monitoramento de produtos
                    </p>
                </div>

                <Tabs defaultValue={media ? 'show' : 'notShow'} onValueChange={(v: any) => setShowKpi(v)}>
                    <TabsList>
                        <TabsTrigger value='show'><ChartColumn /></TabsTrigger>
                        <TabsTrigger value='notShow'><EyeOff /></TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
            
            {/* KPI */}
            {showKpi === 'show' ? <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mb-20">
                <StatCard
                    icon={Boxes}
                    title='Produtos'
                    value={KPI?.stock.data.totalProducts || ''}
                    delay={0.1}
                    key={KPI?.stock.data.totalProducts}
                />

                <StatCard
                    icon={ArrowDown10}
                    title='Total de Entradas'
                    value={KPI?.stock.data.totalEntrada || ''}
                    delay={0.2}
                    key={KPI?.stock.data.totalEntrada}
                />

                <StatCard
                    icon={ShoppingBag}
                    title="Total em Stock"
                    value={KPI?.stock.data.totalStock}
                    growth={parseFloat(((KPI?.stock.data.totalStock || 0) / (KPI?.stock.data.totalEntrada || 0) * 100).toFixed(1))}
                    delay={0.3}
                    key={KPI?.stock.data.totalStock}
                />
                <StatCard
                    icon={Store}
                    title='Stock - Loja'
                    value={KPI?.stock.data.storeStock || ''}
                    growth={parseFloat(((KPI?.stock.data.storeStock || 0) / (KPI?.stock.data.totalStock || 0) * 100).toFixed(1))}
                    delay={0.4}
                    key={KPI?.stock.data.storeStock}
                />

                <StatCard
                    icon={BikeIcon}
                    title='Stock - Entregadores'
                    value={KPI?.stock.data.deliveryStock || ''}
                    delay={0.5}
                    growth={parseFloat(((KPI?.stock.data.deliveryStock || 0) / (KPI?.stock.data.totalStock || 0) * 100).toFixed(1))}
                    key={KPI?.stock.data.deliveryStock}
                />

                <StatCard
                    icon={ChartArea}
                    title="Total Vendidas"
                    value={KPI?.stock.data.totalSalles}
                    growth={parseFloat(((KPI?.stock.data.totalSalles || 0) / (KPI?.stock.data.totalEntrada || 0) * 100).toFixed(1))}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>{formatCurrency(KPI?.stock.data.totalSallesValue || 0)}</p>}
                    delay={0.5}
                    key={KPI?.stock.data.totalSalles}
                />

                <StatCard
                    icon={ShoppingCart}
                    title="Vendas na Loja"
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {formatCurrency((KPI?.stock.data.totalSallesValue || 0) - (KPI?.stock.data.deliverySallesValue || 0))}
                    </p>}
                    value={KPI?.stock.data.storeSalles}
                    growth={parseFloat(((KPI?.stock.data.storeSalles || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.4}
                    key={KPI?.stock.data.storeSalles}
                />

                <StatCard
                    icon={Truck}
                    title="Vendas com Entregadores"
                    value={KPI?.stock.data.deliverySalles}
                    growth={parseFloat(((KPI?.stock.data.deliverySalles || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.3}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {formatCurrency((KPI?.stock.data.deliverySallesValue || 0))}
                    </p>}
                    key={KPI?.stock.data.deliverySalles}
                />

                <StatCard
                    icon={Star}
                    title="Produto mais Vendido"
                    value={KPI?.sales.data.topProducts[0]._sum.quantity}
                    growth={parseFloat(((KPI?.sales.data.topProducts[0]._sum.quantity || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.2}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {products.find(e => e.id === KPI?.sales.data.topProducts[0].productId)?.name}
                    </p>}
                    key={KPI?.stock.data.deliverySalles}
                />

                <StatCard
                    icon={ArrowDown}
                    title='Produtos com Stock Baixo'
                    value={KPI?.stock.data.lowStockProducts || '0'}
                    delay={0.1}
                    key={'stpSL'}
                    mode='error'
                />

            </div> : undefined}

            {/* Filtros */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
                <div className="flex items-center gap-2">
                    <SelectWithIcon
                        icon={Box}
                        onChange={value => setCategoryFilter(value || null)}
                        value={categoryFilter || ''}
                        startOption='Todos'
                        options={categories.map(c => {
                            return {
                                label: c.name,
                                value: c.id
                            }
                        })}
                        placeholder='Filtrar por'
                        not_edit
                    />
                    <Button variant={lowStockOnly ? 'destructive' : 'outline'} onClick={() => setLowStockOnly(!lowStockOnly)}>
                        {lowStockOnly ? 'Todos' : 'Stock baixo'}
                    </Button>
                </div>
                <InputWithIcon
                    icon={Search}
                    not_edit
                    placeholder="Buscar produto..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full md:w-64"
                />
                <div className=" flex gap-4">
                    <Button asChild variant={'outline'}>
                        <Link href={'/deliveryStock'}>
                            Stock com Entregadores
                        </Link>
                    </Button>
                    <Button onClick={() => { OpenModal('CREATE', categories) }} >
                        Criar Produto
                    </Button>
                </div>
            </div>

            {/* Tabela */}
            <ProductTable products={filteredStock} />

            {/* Modals */}
            <StockMovementModal />
        </div>
    )
}