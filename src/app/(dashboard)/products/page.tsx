'use client'

import { useState, useMemo, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ArrowDown, Box, Boxes, Container, Eye, FilePen, FileText, MoreHorizontal, Search, ShieldClose, ShoppingCart, ShoppingCartIcon, } from 'lucide-react'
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



export default function StockPage() {
    const { categories, fetchCategories } = useCategories()
    const { loading: isLoading, fetchKPI, fetchProducts, products, kpi } = useStock()
    const { currentStore } = useStore()

    const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
    const [lowStockOnly, setLowStockOnly] = useState(false)
    const [search, setSearch] = useState('')
    const {push}=useRouter()

    const { OpenModal } = useStockMovement()


    const [selectedProduct, setSelectedProduct] = useState<IProduto>()

    const getStockBadge = (stock: number, low: number, medium: number) => {
        if (stock <= low) return 'destructive'
        if (stock <= medium) return 'outline'
        return 'secondary'
    }

    const getStockLabel = (stock: number, low: number, medium: number) => {
        if (stock <= low) return 'Stock Baixo'
        if (stock <= medium) return 'Stock Médio'
        return 'Stock Alto'
    }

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
            fetchKPI(currentStore.id)
        }
    }, [fetchCategories, currentStore])

    return (
        <div className="p-6 mb-20">
            {/* Header */}
            <div className="space-y-2 mx-5 mb-10">
                <h1 className="text-xl md:text-2xl font-bold">
                    📦 Gestão de Stock
                </h1>
                <p className="text-sm text-muted-foreground">
                    Controle e monitoramento de produtos
                </p>

                {/* KPI */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    <StatCard
                        icon={Boxes}
                        title='Total de Produtos'
                        value={kpi?.totalProducts || ''}
                        delay={0.1}
                        key={'stp'}
                    // mode=''
                    />

                    <StatCard
                        icon={ShoppingCart}
                        title='Unidades Vendidas'
                        value={kpi?.totalVendido || 0}
                        delay={0.1}
                        key={'stpVen'}
                    />

                    <StatCard
                        icon={Container}
                        title='Unidades em Stock'
                        value={kpi?.totalStock || '0'}
                        delay={0.1}
                        key={'stU'}
                    // mode=''
                    />

                    <StatCard
                        icon={ArrowDown}
                        title='Produtos com Stock Baixo'
                        value={kpi?.lowStockProducts || '0'}
                        delay={0.1}
                        key={'stpSL'}
                        mode='error'
                    />

                </div>
            </div>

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
            <ProductTable products={filteredStock}/>

            {/* Modals */}
            <StockMovementModal />
        </div>
    )
}