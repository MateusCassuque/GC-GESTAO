'use client'

import {
    AlertTriangle,
    ArrowUpDown,
    BikeIcon,
    Box,
    Boxes,
    ChartColumn,
    ChevronLeft,
    ChevronRight,
    EyeOff,
    ListFilter,
    Plus,
    RefreshCw,
    Search,
    X,
} from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { SelectWithIcon } from '@/components/lib'
import { PageHeader } from '@/components/layout/PageHeader'
import { Toolbar, ToolbarGroup } from '@/components/layout/Toolbar'
import { SectionCard } from '@/components/layout/SectionCard'
import StockMovementModal from './components/StockMovementModal'
import { ProductViabilityModal } from './components/product-viability-modal'
import { computeProductMetrics } from './[pId]/components/product-metrics'
import type { IProduto } from '@/types'
import { useStockMovement } from '@/store/stock/useStockModal'
import { DownloadList } from '@/components/shared/download'
import { useCategories, useStock, useStore } from '@/store'
import { ProductTable } from './components/productTable'
import { StockKpis } from './components/stock-kpis'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { handleExport } from '@/hooks/export'
import { useMediaQuery } from 'usehooks-ts'
import { toast } from 'sonner'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type StatusFilter = 'all' | 'active' | 'inactive'

type SortOption =
    | 'recent'
    | 'name'
    | 'price-desc'
    | 'price-asc'
    | 'stock-asc'
    | 'stock-desc'
    | 'value-desc'

const STATUS_OPTIONS = [
    { value: 'all', label: 'Todos os estados' },
    { value: 'active', label: 'Activos' },
    { value: 'inactive', label: 'Desactivados' },
]

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'recent', label: 'Mais recentes' },
    { value: 'name', label: 'Nome (A–Z)' },
    { value: 'price-desc', label: 'Preço (maior)' },
    { value: 'price-asc', label: 'Preço (menor)' },
    { value: 'stock-asc', label: 'Stock (menor)' },
    { value: 'stock-desc', label: 'Stock (maior)' },
    { value: 'value-desc', label: 'Valor em stock' },
]

const PAGE_SIZES = [10, 20, 50]

const normalizeText = (value?: string | null) =>
    (value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')

export default function StockPage() {
    const { categories, fetchCategories } = useCategories()
    const { fetchProducts, products, productsLoading } = useStock()
    const { currentStore } = useStore()
    const { fetchKpis } = useDashboardStore()
    const { OpenModal, open: modalOpen } = useStockMovement()

    const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
    const [lowStockOnly, setLowStockOnly] = useState(false)
    const [search, setSearch] = useState('')
    const [sortBy, setSortBy] = useState<SortOption>('recent')
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [refreshing, setRefreshing] = useState(false)
    const [showKpi, setShowKpi] = useState<'show' | 'notShow'>('notShow')
    const [viabilityProduct, setViabilityProduct] = useState<IProduto | null>(null)

    const media = useMediaQuery('(min-width:769px)')
    const wasModalOpen = useRef(false)

    const storeId = currentStore?.id

    const reloadStock = async () => {
        if (!storeId) return
        await Promise.all([
            fetchProducts(storeId),
            fetchCategories(storeId),
            fetchKpis(storeId),
        ])
    }

    useEffect(() => {
        if (!storeId) return
        fetchCategories(storeId)
        fetchProducts(storeId)
        fetchKpis(storeId)
    }, [storeId, fetchCategories, fetchProducts, fetchKpis])

    // Actualiza a listagem e os indicadores quando um modal de stock fecha
    useEffect(() => {
        if (wasModalOpen.current && !modalOpen && storeId) {
            fetchProducts(storeId)
            fetchKpis(storeId)
        }
        wasModalOpen.current = modalOpen
    }, [modalOpen, storeId, fetchProducts, fetchKpis])

    useEffect(() => {
        setShowKpi(media ? 'show' : 'notShow')
    }, [media])

    useEffect(() => {
        setPage(1)
    }, [search, categoryFilter, statusFilter, lowStockOnly, sortBy, pageSize])

    const categoryMap = useMemo(
        () => new Map(categories.map(category => [category.id, category.name])),
        [categories]
    )

    const viabilityMetrics = useMemo(
        () => (viabilityProduct ? computeProductMetrics(viabilityProduct) : null),
        [viabilityProduct]
    )

    const lowStockCount = useMemo(
        () => products.filter(product => product.stock <= product.slowStock).length,
        [products]
    )

    const filteredStock = useMemo(() => {
        const query = normalizeText(search.trim())

        const list = products.filter(item => {
            const categoryName = item.categoryId
                ? categoryMap.get(item.categoryId)
                : item.category?.name

            const matchesCategory = categoryFilter ? item.categoryId === categoryFilter : true
            const matchesLowStock = lowStockOnly ? item.stock <= item.slowStock : true
            const matchesStatus =
                statusFilter === 'all'
                    ? true
                    : statusFilter === 'active'
                        ? item.isActive
                        : !item.isActive
            const matchesSearch =
                !query ||
                normalizeText(item.name).includes(query) ||
                normalizeText(categoryName).includes(query) ||
                normalizeText(item.description).includes(query)

            return matchesCategory && matchesLowStock && matchesStatus && matchesSearch
        })

        return list.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name, 'pt')
                case 'price-desc':
                    return (b.price || 0) - (a.price || 0)
                case 'price-asc':
                    return (a.price || 0) - (b.price || 0)
                case 'stock-asc':
                    return a.stock - b.stock
                case 'stock-desc':
                    return b.stock - a.stock
                case 'value-desc':
                    return (b.price || 0) * b.stock - (a.price || 0) * a.stock
                case 'recent':
                default: {
                    const dateA = new Date(a.createdAt).getTime() || 0
                    const dateB = new Date(b.createdAt).getTime() || 0
                    return dateB - dateA
                }
            }
        })
    }, [products, search, categoryFilter, lowStockOnly, statusFilter, sortBy, categoryMap])

    const totalResults = filteredStock.length
    const totalPages = Math.max(1, Math.ceil(totalResults / pageSize))
    const currentPage = Math.min(page, totalPages)
    const startIndex = (currentPage - 1) * pageSize
    const paginatedStock = filteredStock.slice(startIndex, startIndex + pageSize)
    const endIndex = Math.min(startIndex + pageSize, totalResults)

    const hasActiveFilters =
        !!search.trim() || !!categoryFilter || statusFilter !== 'all' || lowStockOnly

    const clearFilters = () => {
        setSearch('')
        setCategoryFilter(null)
        setStatusFilter('all')
        setLowStockOnly(false)
        setSortBy('recent')
        setPage(1)
    }

    const handleRefresh = async () => {
        if (!storeId) return
        setRefreshing(true)
        try {
            await reloadStock()
            toast.success('Stock actualizado')
        } catch {
            toast.error('Não foi possível actualizar o stock')
        } finally {
            setRefreshing(false)
        }
    }

    return (
        <div className="mx-auto max-w-7xl space-y-5">
            <PageHeader
                icon={Boxes}
                title="Gestão de Stock"
                description="Controle e monitorização de produtos, entradas e saídas"
                actions={
                    <>
                        <Tabs
                            value={showKpi}
                            onValueChange={(value) => setShowKpi(value as 'show' | 'notShow')}
                        >
                            <TabsList>
                                <TabsTrigger value="show" aria-label="Mostrar indicadores">
                                    <ChartColumn />
                                </TabsTrigger>
                                <TabsTrigger value="notShow" aria-label="Ocultar indicadores">
                                    <EyeOff />
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        <Button asChild variant="outline">
                            <Link href="/deliveryStock">
                                E-Stock
                                <BikeIcon />
                            </Link>
                        </Button>

                        <Button onClick={() => OpenModal('CREATE', categories)}>
                            <Plus className="mr-2 h-4 w-4" />
                            Novo Produto
                        </Button>
                    </>
                }
            />

            {/* Indicadores */}
            {showKpi === 'show' ? (
                <StockKpis
                    products={products}
                    lowStockOnly={lowStockOnly}
                    onToggleLowStock={() => setLowStockOnly(prev => !prev)}
                />
            ) : null}

            {/* Filtros */}
            <Toolbar>
                <div className="relative flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-xl bg-muted/50 px-3 py-2">
                    <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por nome, categoria ou descrição..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="h-auto border-0 bg-transparent p-0 pr-6 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    {search ? (
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            aria-label="Limpar pesquisa"
                            className="absolute right-2.5 flex size-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    ) : null}
                </div>

                <ToolbarGroup>
                    <SelectWithIcon
                        icon={Box}
                        onChange={value => setCategoryFilter(value && value.trim() ? value : null)}
                        value={categoryFilter || ' '}
                        startOption="Todas as categorias"
                        options={categories.map(category => ({
                            label: category.name,
                            value: category.id,
                        }))}
                        placeholder="Categoria"
                        not_edit
                    />

                    <SelectWithIcon
                        icon={ListFilter}
                        onChange={value => setStatusFilter(value as StatusFilter)}
                        value={statusFilter}
                        options={STATUS_OPTIONS}
                        placeholder="Estado"
                        not_edit
                        notPrimary
                    />

                    <SelectWithIcon
                        icon={ArrowUpDown}
                        onChange={value => setSortBy(value as SortOption)}
                        value={sortBy}
                        options={SORT_OPTIONS}
                        placeholder="Ordenar"
                        not_edit
                        notPrimary
                    />

                    <Button
                        size="sm"
                        variant={lowStockOnly ? 'destructive' : 'outline'}
                        className="rounded-full"
                        onClick={() => setLowStockOnly(prev => !prev)}
                        aria-pressed={lowStockOnly}
                    >
                        <AlertTriangle className="size-3.5" />
                        Stock baixo
                        <span
                            className={cn(
                                'ml-1 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums',
                                lowStockOnly
                                    ? 'bg-white/20 text-destructive-foreground'
                                    : 'bg-destructive/10 text-destructive'
                            )}
                        >
                            {lowStockCount}
                        </span>
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 p-0"
                        onClick={handleRefresh}
                        disabled={refreshing}
                        aria-label="Actualizar stock"
                        title="Actualizar stock"
                    >
                        <RefreshCw className={cn('h-4 w-4', refreshing && 'animate-spin')} />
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
                description={
                    hasActiveFilters
                        ? `${filteredStock.length} de ${products.length} produtos correspondem aos filtros`
                        : `${filteredStock.length} ${filteredStock.length === 1 ? 'produto listado' : 'produtos listados'}`
                }
                icon={Boxes}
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
                <ProductTable
                    products={paginatedStock}
                    loading={productsLoading && !refreshing}
                    hasActiveFilters={hasActiveFilters}
                    onClearFilters={clearFilters}
                    onCreate={() => OpenModal('CREATE', categories)}
                    onCalculate={setViabilityProduct}
                />

                {totalResults > 0 ? (
                    <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-muted-foreground">
                            A mostrar <strong className="font-medium text-foreground">{startIndex + 1}–{endIndex}</strong> de{' '}
                            <strong className="font-medium text-foreground">{totalResults}</strong>{' '}
                            {totalResults === 1 ? 'produto' : 'produtos'}
                        </p>

                        <div className="flex flex-wrap items-center gap-2">
                            <Select
                                value={String(pageSize)}
                                onValueChange={value => setPageSize(Number(value))}
                            >
                                <SelectTrigger className="h-8 w-[108px] text-xs" aria-label="Produtos por página">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {PAGE_SIZES.map(size => (
                                        <SelectItem key={size} value={String(size)}>
                                            {size} por página
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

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

            {/* Modals */}
            <StockMovementModal />
            {viabilityProduct && viabilityMetrics ? (
                <ProductViabilityModal
                    open={Boolean(viabilityProduct)}
                    onOpenChange={open => {
                        if (!open) setViabilityProduct(null)
                    }}
                    product={viabilityProduct}
                    metrics={viabilityMetrics}
                    onSaved={() => reloadStock()}
                />
            ) : null}
        </div>
    )
}
