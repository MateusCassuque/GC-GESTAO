'use client'

import { useState, useMemo, useEffect } from 'react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { BadgeDollarSign, Box, FileText, MoreHorizontal, Users2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { InputWithIcon, SelectWithIcon } from '@/components/lib'
import { StockTableSkeleton } from './components/StockTableSkeleton'
import { useForm } from 'react-hook-form'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { ComboSelect } from './components/comboSelect'
import { useCategories, useStore } from '@/store'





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
    const { categories, fetchCategories } = useCategories()
    const { currentStore } = useStore()

    const form = useForm({
        defaultValues: {
            name: '',
            price: 0,
            stock: 0,
            categoryId: ''
        }
    })

    useEffect(() => {
        if (currentStore?.id)
            fetchCategories(currentStore.id)
    }, [fetchCategories, currentStore])

    const [categoryFilter, setCategoryFilter] = useState<string | null>(null)
    const [lowStockOnly, setLowStockOnly] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [search, setSearch] = useState('')

    const [openModal, setOpenModal] = useState(false)
    const [modalType, setModalType] = useState<'create' | 'edit' | 'adjust' | null>(null)
    const [selectedProduct, setSelectedProduct] = useState<any>(null)
    const [formData, setFormData] = useState({ name: '', categoryId: '', price: 0, stock: 0 })

    const [loadingAction, setLoadingAction] = useState<string | null>(null)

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
        return fakeStock.filter(item => {
            const matchesCategory = categoryFilter ? item.categoryId === categoryFilter : true
            const matchesLowStock = lowStockOnly ? item.stock <= item.lowStockThreshold : true
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
            return matchesCategory && matchesLowStock && matchesSearch
        })
    }, [fakeStock, categoryFilter, lowStockOnly, search])

    const openModalFor = (type: 'create' | 'edit' | 'adjust', product?: any) => {
        setModalType(type)
        setSelectedProduct(product || null)
        if (product) {
            setFormData({
                name: product.name,
                categoryId: product.categoryId,
                price: product.price,
                stock: product.stock
            })
        } else {
            setFormData({ name: '', categoryId: '', price: 0, stock: 0 })
        }
        setOpenModal(true)
    }

    const handleSave = async () => {
        // try {
        //     setLoadingAction('save')
        //     if (modalType === 'create') await createProduct(formData) && toast.success('Produto criado!')
        //     if (modalType === 'edit' && selectedProduct) await editProduct(selectedProduct.id, formData) && toast.success('Produto atualizado!')
        //     if (modalType === 'adjust' && selectedProduct) await adjustStock(selectedProduct.id, formData.stock) && toast.success('Stock ajustado!')
        //     refreshStock()
        //     setOpenModal(false)
        // } catch (err: any) {
        //     toast.error(err.message || 'Erro ao salvar')
        // } finally {
        //     setLoadingAction(null)
        // }
    }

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
            </div>

            {/* Filtros */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-4">
                <div className="flex items-center gap-2">
                    <SelectWithIcon
                        icon={Box}
                        onChange={value => setCategoryFilter(value || null)}
                        value={categoryFilter || ''}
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
                <Input
                    placeholder="Buscar produto..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full md:w-64"
                />
                <Button onClick={() => openModalFor('create')} disabled={loadingAction === 'save'}>
                    {loadingAction === 'save' && modalType === 'create' ? 'Carregando...' : 'Criar Produto'}
                </Button>
            </div>

            {/* Tabela */}
            <motion.div layout>
                {isLoading ? <StockTableSkeleton rows={5} /> : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead>Categoria</TableHead>
                                <TableHead>Preço</TableHead>
                                <TableHead>Stock atual</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStock.map(product => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{categories.find(c => c.id === product.categoryId)?.name || '-'}</TableCell>
                                    <TableCell>{product.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                    <TableCell>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Badge variant={getStockBadge(product.stock, product.lowStockThreshold, product.mediumStockThreshold)}>
                                                    {product.stock}
                                                </Badge>
                                            </TooltipTrigger>
                                            <TooltipContent>{getStockLabel(product.stock, product.lowStockThreshold, product.mediumStockThreshold)}</TooltipContent>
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
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => openModalFor('edit', product)}>Editar</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => openModalFor('adjust', product)}>Ajustar Stock</DropdownMenuItem>
                                                <DropdownMenuItem
                                                    // onClick={() => handleToggleActive(product)}
                                                    disabled={loadingAction === `toggle-${product.id}`}
                                                >
                                                    {loadingAction === `toggle-${product.id}` ? 'Carregando...' : product.active ? 'Desativar' : 'Ativar'}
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

            {/* Modal */}
            <Dialog open={openModal} onOpenChange={setOpenModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {modalType === 'create' && 'Criar Produto'}
                            {modalType === 'edit' && 'Editar Produto'}
                            {modalType === 'adjust' && 'Ajustar Stock'}
                        </DialogTitle>
                    </DialogHeader>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSave)} >
                            <DialogDescription className="flex flex-col gap-4">
                                {(modalType === 'create' || modalType === 'edit') && (
                                    <>
                                        <FormField
                                            name="name"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={FileText}
                                                        not_edit
                                                        placeholder="Nome"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="categoryId"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <ComboSelect
                                                        {...field}
                                                        // icon={Users2}
                                                        options={categories.map(c => {
                                                            return {
                                                                label: c.name,
                                                                value: c.id
                                                            }
                                                        })}
                                                        onValueChange={field.onChange}
                                                        placeholder='Categória'
                                                    // not_edit
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="price"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={BadgeDollarSign}
                                                        type="number"
                                                        not_edit
                                                        placeholder="Preço"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            name="price"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <InputWithIcon
                                                        not_edit
                                                        icon={Box}
                                                        type="number"
                                                        placeholder="Stock inicial"
                                                        disabled={modalType === 'edit'}
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                    </>
                                )}
                                {modalType === 'adjust' && (
                                    <Input
                                        type="number"
                                        placeholder="Novo stock"
                                        value={formData.stock}
                                        onChange={e => setFormData({ ...formData, stock: Number(e.target.value) })}
                                    />
                                )}
                            </DialogDescription>
                            <DialogFooter>
                                <Button
                                    // onClick={handleSave} 
                                    disabled={loadingAction === 'save'}>
                                    {loadingAction === 'save' ? 'Carregando...' : 'Salvar'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </div>
    )
}