'use client'

import { ArrowDown, ArrowDown10, BikeIcon, Box, Boxes, ChartArea, ChartColumn, EyeOff, Plus, Search, ShoppingBag, ShoppingCart, Star, Store, Truck, } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { SelectWithIcon } from '@/components/lib'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import { SectionCard } from '@/components/layout/SectionCard'
import StockMovementModal from './components/StockMovementModal'
import { useStockMovement } from '@/store/stock/useStockModal'
import { DownloadList } from '@/components/shared/download'
import { useCategories, useStock, useStore } from '@/store'
import { ProductTable } from './components/productTable'
import { StatCard } from '@/components/admin/stat-card'
import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { handleExport } from '@/hooks/export'
import { formatCurrency } from '@/lib/utils'
import { useMediaQuery } from 'usehooks-ts'
import Link from 'next/link'

export default function StockPage() {
    const { categories, fetchCategories } = useCategories()
    const { fetchProducts, products } = useStock()
    const { currentStore } = useStore()
    const { KPI } = useDashboardStore()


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
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Boxes}
                title="Gestão de Stock"
                description="Controle e monitoramento de produtos, entradas e saídas"
                actions={
                    <>
                        <Tabs defaultValue={media ? 'show' : 'notShow'} onValueChange={(v: any) => setShowKpi(v)}>
                            <TabsList>
                                <TabsTrigger value='show' aria-label="Mostrar indicadores">
                                    <ChartColumn />
                                </TabsTrigger>
                                <TabsTrigger value='notShow' aria-label="Ocultar indicadores">
                                    <EyeOff />
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        <Button asChild variant={'outline'}>
                            <Link href={'/deliveryStock'}>
                                E-Stock
                                <BikeIcon />
                            </Link>
                        </Button>

                        <Button onClick={() => { OpenModal('CREATE', categories) }}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Produto
                        </Button>
                    </>
                }
            />

            {/* KPI */}
            {showKpi === 'show' ? <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                <StatCard
                    icon={Boxes}
                    title='Produtos'
                    value={KPI?.stock.data.totalProducts || ''}
                    delay={0.1}
                    key={1}
                />

                <StatCard
                    icon={ArrowDown10}
                    title='Total de Entradas'
                    value={KPI?.stock.data.totalEntrada || ''}
                    delay={0.2}
                    key={2}
                />

                <StatCard
                    icon={ShoppingBag}
                    title="Total em Stock"
                    value={KPI?.stock.data.totalStock}
                    growth={parseFloat(((KPI?.stock.data.totalStock || 0) / (KPI?.stock.data.totalEntrada || 0) * 100).toFixed(1)) || 0}
                    delay={0.3}
                    key={3}
                />
                <StatCard
                    icon={Store}
                    title='Stock - Loja'
                    value={KPI?.stock.data.storeStock || ''}
                    growth={parseFloat(((KPI?.stock.data.storeStock || 0) / (KPI?.stock.data.totalStock || 0) * 100).toFixed(1)) || 0}
                    delay={0.4}
                    key={4}
                />

                <StatCard
                    icon={BikeIcon}
                    title='Stock - Entregadores'
                    value={KPI?.stock.data.deliveryStock || ''}
                    delay={0.5}
                    growth={parseFloat(((KPI?.stock.data.deliveryStock || 0) / (KPI?.stock.data.totalStock || 0) * 100).toFixed(1)) || 0}
                    key={5}
                />

                <StatCard
                    icon={ChartArea}
                    title="Total Vendidas"
                    value={KPI?.stock.data.totalSalles}
                    growth={parseFloat((((KPI?.stock.data.totalSalles || 0) / (KPI?.stock.data.totalEntrada || 0) * 100).toFixed(1))) || 0}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>{formatCurrency(KPI?.stock.data?.totalSallesValue || 0)}</p>}
                    delay={0.5}
                    key={6}
                />

                {KPI?.stock.data.totalSallesValue ? <StatCard
                    icon={ShoppingCart}
                    title="Vendas na Loja"
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {formatCurrency((KPI?.stock.data.totalSallesValue || 0) - (KPI?.stock.data.deliverySallesValue || 0))}
                    </p>}
                    value={KPI?.stock.data.storeSalles}
                    growth={parseFloat(((KPI?.stock.data.storeSalles || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.4}
                    key={7}
                /> : undefined}

                {KPI?.stock.data.deliverySallesValue ? <StatCard
                    icon={Truck}
                    title="Vendas com Entregadores"
                    value={KPI?.stock.data.deliverySalles}
                    growth={parseFloat(((KPI?.stock.data.deliverySalles || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.3}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {formatCurrency((KPI?.stock.data.deliverySallesValue || 0))}
                    </p>}
                    key={8}
                />
                    : undefined}
                {KPI?.sales.data?.topProducts?.length ? <StatCard
                    icon={Star}
                    title="Produto mais Vendido"
                    value={KPI?.sales.data.topProducts[0]?._sum.quantity}
                    growth={parseFloat(((KPI?.sales.data.topProducts[0]?._sum.quantity || 0) / (KPI?.stock.data.totalSalles || 0) * 100).toFixed(1))}
                    delay={0.2}
                    description={<p className='m-0 p-0 text-sm text-muted-foreground'>
                        {products.find(e => e.id === KPI?.sales.data.topProducts[0]?.productId)?.name}
                    </p>}
                    key={9}
                /> : undefined}

                <StatCard
                    icon={ArrowDown}
                    title='Produtos com Stock Baixo'
                    value={KPI?.stock.data.lowStockProducts || '0'}
                    delay={0.1}
                    key={10}
                    mode='error'
                />

            </div> : undefined}

            {/* Filtros */}
            <Toolbar>
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar produto..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                </div>

                <ToolbarGroup>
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
                        placeholder='Categoria'
                        not_edit
                    />

                    <Button
                        size="sm"
                        variant={lowStockOnly ? 'destructive' : 'outline'}
                        className="rounded-full"
                        onClick={() => setLowStockOnly(!lowStockOnly)}
                    >
                        {lowStockOnly ? 'Mostrar todos' : 'Stock baixo'}
                    </Button>

                    <DownloadList
                        onCSV={() => handleExport('csv', 'product', filteredStock)}
                        onPDF={() => handleExport('pdf', 'product', filteredStock)}
                        onEXCEL={() => handleExport('excel', 'product', filteredStock)}
                    />
                </ToolbarGroup>
            </Toolbar>

            {/* Tabela */}
            <SectionCard
                title="Produtos"
                description={`${filteredStock.length} ${filteredStock.length === 1 ? 'produto listado' : 'produtos listados'}`}
                icon={Boxes}
                flush
            >
                <ProductTable products={filteredStock} />
            </SectionCard>

            {/* Modals */}
            <StockMovementModal />
        </div>
    )
}