'use client'

import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { ArrowUpNarrowWideIcon, Eye, FilePen, FileText, ImagePlus, MoreHorizontal, ShieldClose } from 'lucide-react'
import { motion } from 'framer-motion'
import { useCategories, useStock } from '@/store'
import { IProduto } from '@/types'
import { Separator } from '@/components/ui/separator'
import { useStockMovement } from '@/store/stock/useStockModal'
import { useRouter } from 'next/navigation'
import StockMovementModal from './StockMovementModal'
import { StockTableSkeleton } from './StockTableSkeleton'


interface props {
    products: IProduto[]
}

export const ProductTable: React.FC<props> = ({ products }) => {
    const { categories } = useCategories()
    const { loading: isLoading, toggleActive } = useStock()

    const { push } = useRouter()

    const { OpenModal } = useStockMovement()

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

    const handleToggleActive = async (product: IProduto) => {
        const confirm = window.confirm(`Tem certeza que deseja ${product.isActive ? 'desativar' : 'ativar'} este produto?`)
        if (!confirm) return
        await toggleActive(product.id)
    }

    return (
        <div className="p-6 mb-20">
            {/* Tabela */}
            <motion.div layout>
                {isLoading ? <StockTableSkeleton rows={5} /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead className='not-sm:hidden'>Categoria</TableHead>
                                <TableHead>Preço</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead className='not-sm:hidden'>Status</TableHead>
                                <TableHead>Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map(product => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.name}</TableCell>

                                    {/* Category */}
                                    <TableCell className='not-sm:hidden'>{categories.find(c => c.id === product.categoryId)?.name || '-'}</TableCell>

                                    {/* Preço */}
                                    <TableCell>{product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>

                                    {/* Stock */}
                                    <TableCell>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Badge variant={getStockBadge(product.stock, product.slowStock, product.middleStock)}>
                                                    {product.stock}
                                                </Badge>
                                            </TooltipTrigger>
                                            <TooltipContent>{getStockLabel(product.stock, product.slowStock, product.middleStock)}</TooltipContent>
                                        </Tooltip>
                                    </TableCell>

                                    {/* Status */}
                                    <TableCell className='not-sm:hidden'>
                                        <Badge variant={product.isActive ? 'secondary' : 'destructive'}>
                                            {product.isActive ? 'Ativo' : 'Desativado'}
                                        </Badge>
                                    </TableCell>

                                    {/* Menu dropdown */}
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => push(`/products/${product.id}`)}><Eye /> Detalhes</DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        e.preventDefault()
                                                        handleToggleActive(product)
                                                    }}
                                                    disabled={isLoading}
                                                    className={`${product.isActive ? 'text-red-700' : 'text-green-700'}`}
                                                >
                                                    <ShieldClose />
                                                    {isLoading ? 'Carregando...' : product.isActive ? 'Desativar' : 'Ativar'}
                                                </DropdownMenuItem>
                                                <Separator />
                                                <DropdownMenuItem onClick={() => OpenModal('EDIT', [], product)}><FileText /> Editar</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => OpenModal('AJUST', [], product)}>
                                                    <ArrowUpNarrowWideIcon /> Ajustar Stock
                                                </DropdownMenuItem>

                                                <DropdownMenuItem onClick={() => OpenModal('IMAGE', [], product)}>
                                                    <ImagePlus />
                                                    {product.productImages?.length ? 'Alterar Imagens' : 'Adicionar Imagens'}
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </motion.div>
        </div>
    )
}