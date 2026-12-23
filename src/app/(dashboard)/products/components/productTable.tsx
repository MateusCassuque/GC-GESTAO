'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import {
    ArrowUpNarrowWideIcon,
    Calculator,
    Eye,
    FilePen,
    ImagePlus,
    MoreHorizontal,
    Package,
    PackagePlus,
    Plus,
    RefreshCw,
    ShieldClose,
    Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useCategories, useStock } from '@/store'
import { IProduto } from '@/types'
import { Separator } from '@/components/ui/separator'
import { useStockMovement } from '@/store/stock/useStockModal'
import { StockTableSkeleton } from './StockTableSkeleton'
import { cn, formatCurrency } from '@/lib/utils'

interface props {
    products: IProduto[]
    loading?: boolean
    hasActiveFilters?: boolean
    onClearFilters?: () => void
    onCreate?: () => void
    onCalculate?: (product: IProduto) => void
}

export const ProductTable: React.FC<props> = ({
    products,
    loading = false,
    hasActiveFilters = false,
    onClearFilters,
    onCreate,
    onCalculate,
}) => {
    const { categories } = useCategories()
    const { toggleActive } = useStock()
    const { push } = useRouter()
    const { OpenModal } = useStockMovement()
    const [busyId, setBusyId] = useState<string | null>(null)

    const getCategoryName = (product: IProduto) =>
        categories.find(c => c.id === product.categoryId)?.name || product.category?.name || '-'

    const getStockTone = (stock: number, low: number, medium: number) => {
        if (stock <= low) {
            return {
                label: 'Stock baixo',
                badge: 'border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400',
                dot: 'bg-red-500',
            }
        }
        if (stock <= medium) {
            return {
                label: 'Stock médio',
                badge: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400',
                dot: 'bg-amber-500',
            }
        }
        return {
            label: 'Stock alto',
            badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
            dot: 'bg-emerald-500',
        }
    }

    const handleToggleActive = async (product: IProduto) => {
        const confirm = window.confirm(
            `Tem certeza que deseja ${product.isActive ? 'desactivar' : 'activar'} este produto?`
        )
        if (!confirm) return

        setBusyId(product.id)
        try {
            await toggleActive(product.id)
        } finally {
            setBusyId(null)
        }
    }

    if (loading) return <StockTableSkeleton rows={6} />

    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 ring-1 ring-primary/10">
                    {hasActiveFilters ? (
                        <Sparkles className="size-6 text-primary" />
                    ) : (
                        <Package className="size-6 text-primary" />
                    )}
                </div>
                <div>
                    <p className="font-medium">
                        {hasActiveFilters ? 'Nenhum produto encontrado' : 'Ainda não há produtos'}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        {hasActiveFilters
                            ? 'Ajuste os filtros ou a pesquisa para encontrar o que procura.'
                            : 'Adicione o primeiro produto para começar a gerir o seu stock.'}
                    </p>
                </div>
                {hasActiveFilters && onClearFilters ? (
                    <Button variant="outline" size="sm" onClick={onClearFilters}>
                        <RefreshCw className="size-4" />
                        Limpar filtros
                    </Button>
                ) : !hasActiveFilters && onCreate ? (
                    <Button size="sm" onClick={onCreate}>
                        <Plus className="size-4" />
                        Novo Produto
                    </Button>
                ) : null}
            </div>
        )
    }

    return (
        <motion.div layout>
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead>Produto</TableHead>
                        <TableHead className="hidden sm:table-cell">Categoria</TableHead>
                        <TableHead>Preço</TableHead>
                        <TableHead>Stock</TableHead>
                        <TableHead className="hidden lg:table-cell">Valor em stock</TableHead>
                        <TableHead className="hidden sm:table-cell">Estado</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map(product => {
                        const tone = getStockTone(product.stock, product.slowStock, product.middleStock)
                        const cover = product.productImages?.find(img => img.position === 0)?.url
                            || product.productImages?.[0]?.url
                        const price = product.price || 0
                        const isBusy = busyId === product.id

                        return (
                            <TableRow key={product.id} className="group">
                                {/* Produto */}
                                <TableCell>
                                    <div className="flex min-w-0 items-center gap-3">
                                        {cover ? (
                                            <img
                                                src={cover}
                                                alt={product.name}
                                                loading="lazy"
                                                className="size-10 shrink-0 rounded-xl border object-cover shadow-sm"
                                            />
                                        ) : (
                                            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-muted/60 text-muted-foreground">
                                                <Package className="size-4" />
                                            </span>
                                        )}

                                        <div className="min-w-0">
                                            <Link
                                                href={`/products/${product.id}`}
                                                className="line-clamp-1 max-w-[180px] font-medium leading-tight hover:underline sm:max-w-[260px]"
                                            >
                                                {product.name}
                                            </Link>
                                            <p className="mt-0.5 text-xs text-muted-foreground sm:hidden">
                                                {getCategoryName(product)}
                                            </p>
                                            <p className="mt-0.5 hidden text-[11px] text-muted-foreground/80 sm:block">
                                                #{product.id.slice(0, 6)}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Categoria */}
                                <TableCell className="hidden sm:table-cell">
                                    <span className="inline-flex max-w-[160px] items-center truncate rounded-full border bg-muted/40 px-2.5 py-1 text-xs text-muted-foreground">
                                        {getCategoryName(product)}
                                    </span>
                                </TableCell>

                                {/* Preço */}
                                <TableCell className="whitespace-nowrap font-medium tabular-nums">
                                    {formatCurrency(price)}
                                </TableCell>

                                {/* Stock */}
                                <TableCell>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <span
                                                className={cn(
                                                    'inline-flex min-w-12 items-center justify-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold tabular-nums',
                                                    tone.badge
                                                )}
                                            >
                                                <span className={cn('size-1.5 rounded-full', tone.dot)} />
                                                {product.stock}
                                            </span>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            {tone.label} · mínimo {product.slowStock} · médio {product.middleStock}
                                        </TooltipContent>
                                    </Tooltip>
                                </TableCell>

                                {/* Valor em stock */}
                                <TableCell className="hidden whitespace-nowrap tabular-nums text-muted-foreground lg:table-cell">
                                    {formatCurrency(price * product.stock)}
                                </TableCell>

                                {/* Estado */}
                                <TableCell className="hidden sm:table-cell">
                                    <Badge
                                        variant="outline"
                                        className={cn(
                                            'gap-1.5 font-medium',
                                            product.isActive
                                                ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                                : 'border-muted-foreground/25 bg-muted text-muted-foreground'
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                'size-1.5 rounded-full',
                                                product.isActive ? 'bg-emerald-500' : 'bg-muted-foreground/60'
                                            )}
                                        />
                                        {product.isActive ? 'Activo' : 'Desactivado'}
                                    </Badge>
                                </TableCell>

                                {/* Ações */}
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        {onCalculate ? (
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="size-8 hidden sm:inline-flex"
                                                        onClick={() => onCalculate(product)}
                                                        aria-label={`Calcular viabilidade de ${product.name}`}
                                                    >
                                                        <Calculator className="size-4" />
                                                    </Button>
                                                </TooltipTrigger>
                                                <TooltipContent>Calcular viabilidade</TooltipContent>
                                            </Tooltip>
                                        ) : null}

                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-8 hidden sm:inline-flex"
                                                    onClick={() => OpenModal('AJUST', [], product)}
                                                    aria-label={`Ajustar stock de ${product.name}`}
                                                >
                                                    <PackagePlus className="size-4" />
                                                </Button>
                                            </TooltipTrigger>
                                            <TooltipContent>Ajustar stock</TooltipContent>
                                        </Tooltip>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="size-8"
                                                    aria-label={`Mais ações para ${product.name}`}
                                                >
                                                    <MoreHorizontal className="size-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => push(`/products/${product.id}`)}>
                                                    <Eye /> Detalhes
                                                </DropdownMenuItem>
                                                {onCalculate ? (
                                                    <DropdownMenuItem onClick={() => onCalculate(product)}>
                                                        <Calculator /> Calcular viabilidade
                                                    </DropdownMenuItem>
                                                ) : null}
                                                <DropdownMenuItem onClick={() => OpenModal('EDIT', [], product)}>
                                                    <FilePen /> Editar
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => OpenModal('AJUST', [], product)}>
                                                    <ArrowUpNarrowWideIcon /> Ajustar Stock
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => OpenModal('IMAGE', [], product)}>
                                                    <ImagePlus />
                                                    {product.productImages?.length ? 'Alterar Imagens' : 'Adicionar Imagens'}
                                                </DropdownMenuItem>
                                                <Separator />
                                                <DropdownMenuItem
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        e.preventDefault()
                                                        if (!isBusy) handleToggleActive(product)
                                                    }}
                                                    disabled={isBusy}
                                                    className={cn(
                                                        product.isActive ? 'text-red-600' : 'text-emerald-600'
                                                    )}
                                                >
                                                    <ShieldClose />
                                                    {isBusy
                                                        ? 'A actualizar...'
                                                        : product.isActive
                                                            ? 'Desactivar'
                                                            : 'Activar'}
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </motion.div>
    )
}
