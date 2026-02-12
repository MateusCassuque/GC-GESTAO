'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Box, MoreHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { SelectWithIcon } from '@/components/lib'

/* ============================= */
/* 🔥 Dados Fake */
/* ============================= */

const fakeCategories = [
    { value: '1', label: 'Bebidas', id: '1' },
    { value: '2', label: 'Snacks', id: '2' },
    { value: '3', label: 'Mercearia', id: '3' }
]

const fakeStock = [
    {
        id: 'p1',
        name: 'Coca-Cola 2L',
        categoryId: '1',
        price: 1200,
        stock: 5,
        lowStockThreshold: 5,
        mediumStockThreshold: 15,
        active: true
    },
    {
        id: 'p2',
        name: 'Sumo Compal',
        categoryId: '1',
        price: 850,
        stock: 20,
        lowStockThreshold: 5,
        mediumStockThreshold: 15,
        active: true
    },
    {
        id: 'p3',
        name: 'Bolacha Maria',
        categoryId: '2',
        price: 600,
        stock: 2,
        lowStockThreshold: 5,
        mediumStockThreshold: 15,
        active: false
    }
]

export default function StockPage() {
    const [products, setProducts] = useState(fakeStock)
    const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
    const [lowStockOnly, setLowStockOnly] = useState(false)
    const [search, setSearch] = useState('')

    /* ============================= */
    /* 🔥 Helpers Premium */
    /* ============================= */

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

    const filteredProducts = useMemo(() => {
        return products.filter(item => {
            const matchesCategory = categoryFilter ? item.categoryId === categoryFilter : true
            const matchesLowStock = lowStockOnly ? item.stock <= item.lowStockThreshold : true
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
            return matchesCategory && matchesLowStock && matchesSearch
        })
    }, [products, categoryFilter, lowStockOnly, search])

    const toggleActive = (id: string) => {
        setProducts(prev =>
            prev.map(p =>
                p.id === id ? { ...p, active: !p.active } : p
            )
        )
    }

    /* ============================= */
    /* 📱 UI Mobile First */
    /* ============================= */

    return (
        <div className="p-4 md:p-6 space-y-6">

            {/* Header */}
            <div className="space-y-2">
                <h1 className="text-xl md:text-2xl font-bold">
                    📦 Gestão de Stock
                </h1>
                <p className="text-sm text-muted-foreground">
                    Controle e monitoramento de produtos
                </p>
            </div>

            {/* Filtros - Mobile First */}
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">

                <div className="flex flex-col gap-3 md:flex-row">

                    <SelectWithIcon
                        icon={Box}
                        onChange={value => setCategoryFilter(value || null)}
                        value={categoryFilter || ''}
                        options={fakeCategories}
                        placeholder='Filtrar por'
                        not_edit
                    />

                    <Button
                        variant={lowStockOnly ? 'destructive' : 'outline'}
                        className="w-full md:w-auto"
                        onClick={() => setLowStockOnly(!lowStockOnly)}
                    >
                        {lowStockOnly ? 'Mostrar Todos' : 'Stock Baixo'}
                    </Button>
                </div>

                <Input
                    placeholder="Buscar produto..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full md:w-64"
                />
            </div>

            {/* Tabela */}
            <div className="rounded-xl border overflow-hidden">

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Produto</TableHead>
                            <TableHead className="hidden md:table-cell">Categoria</TableHead>
                            <TableHead>Preço</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead />
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        <AnimatePresence>
                            {filteredProducts.map(product => (
                                <motion.tr
                                    key={product.id}
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <TableCell className="font-medium">
                                        {product.name}
                                    </TableCell>

                                    <TableCell className="hidden md:table-cell">
                                        {fakeCategories.find(c => c.id === product.categoryId)?.label}
                                    </TableCell>

                                    <TableCell>
                                        {product.price.toLocaleString('pt-AO', {
                                            style: 'currency',
                                            currency: 'AOA'
                                        })}
                                    </TableCell>

                                    <TableCell>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Badge variant={getStockBadge(
                                                    product.stock,
                                                    product.lowStockThreshold,
                                                    product.mediumStockThreshold
                                                )}>
                                                    {product.stock}
                                                </Badge>
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                {getStockLabel(
                                                    product.stock,
                                                    product.lowStockThreshold,
                                                    product.mediumStockThreshold
                                                )}
                                            </TooltipContent>
                                        </Tooltip>
                                    </TableCell>

                                    <TableCell>
                                        <Badge variant={product.active ? 'secondary' : 'destructive'}>
                                            {product.active ? 'Ativo' : 'Desativado'}
                                        </Badge>
                                    </TableCell>

                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem>
                                                    Editar
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    Ajustar Stock
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => toggleActive(product.id)}
                                                >
                                                    {product.active ? 'Desativar' : 'Ativar'}
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </TableBody>
                </Table>

            </div>

            {/* Empty State Premium */}
            {filteredProducts.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10 border rounded-xl"
                >
                    <p className="text-muted-foreground">
                        Nenhum produto encontrado.
                    </p>
                </motion.div>
            )}

        </div>
    )
}