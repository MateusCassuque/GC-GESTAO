'use client'

import { Button } from '@/components/ui/button'
import { BadgeDollarSign, Box, Boxes, FileAxis3dIcon, FileChartPieIcon, FileEdit, FileText, Loader2, Plus, Save, ShoppingBag, ShoppingBasket, ShoppingCart, X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { InputWithIcon } from '@/components/lib'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { ComboSelect } from './comboSelect'
import { ICategory, useStock, useStore } from '@/store'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { IProduto } from '@/types'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

interface CreateModal {
    open: boolean
    setOpne: Dispatch<SetStateAction<boolean>>
    modalType: 'create' | 'edit' | 'adjust' | 'view'
    categories: ICategory[]
    product?: IProduto
}

const schemaCategories = z.object({ name: z.string() })
type schemaCategoriesTypes = z.infer<typeof schemaCategories>

const schema = z.object({
    categoryId: z.string().optional(),
    name: z.string().min(2, 'Por favor, Informe o nome do produto'),
    categoryName: z.string().optional(),
    price: z.string().nonempty('Informe o Preço'),
    stock: z.string().nonempty('Informe a quantidade inicial no stock'),
    type: z.string().optional(),
    size: z.string().optional(),
    color: z.string().optional(),
    middleStock: z.string().optional(),
    slowStock: z.string().optional(),
})
type schemaType = z.infer<typeof schema>

export const ProductModal: React.FC<CreateModal> = ({ open, setOpne, modalType, categories, product }) => {
    const { loading, adjustStock, createProduct, updateProduct } = useStock()
    const [categoryName, setCategoryName] = useState(false)
    const [noEdit, setNoEdit] = useState(true)

    const { currentStore } = useStore()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            categoryId: '',
            name: '',
            price: '',
            stock: '',
            type: '',
            size: '',
            color: '',
            slowStock: '',
            middleStock: '',
        }
    })

    const handleSubmit = async (data: schemaType) => {
        if (currentStore?.id) {
            const normalData = {
                middleStock: Number.parseInt(data.middleStock || ''),
                slowStock: Number.parseInt(data.slowStock || ''),
                price: Number.parseInt(data.price),
                categoryId: data.categoryId,
                categoryName: data.categoryName,
                storeId: currentStore.id,
                color: data.color,
                size: data.size,
                type: data.type,
                name: data.name,
            }

            if (modalType === 'edit' && product) {
                const res = await updateProduct(product.id, { ...normalData })
                if (res) {
                    setOpne(false)
                }
                return
            }

            if (modalType === 'create') {
                const res = await createProduct({
                    ...normalData,
                    stock: Number.parseInt(data.stock),
                    storeId: currentStore.id,
                    images: []
                })

                if (res) {
                    clearForm()
                    return
                }
            }
        } else toast.warning('Id do Loja não fornecido, actualiza a página')
    }

    const clearForm = () => {
        form.setValue('name', '')
        form.setValue('price', '')
        form.setValue('stock', '')
        form.setValue('categoryId', '')
        form.setValue('categoryName', '')

        form.setValue('slowStock', '')
        form.setValue('middleStock', '')
        form.setValue('type', '')
        form.setValue('color', '')
        form.setValue('size', '')
    }

    const setForm = (product: IProduto) => {
        form.setValue('name', product.name)
        form.setValue('price', product.price.toString())
        form.setValue('stock', product.stock.toString())
        form.setValue('categoryId', product?.categoryId || '')

        form.setValue('slowStock', product.slowStock.toString())
        form.setValue('middleStock', product.middleStock.toString())
        form.setValue('type', product?.type || '')
        form.setValue('color', product?.color || '')
        form.setValue('size', product?.size || '')

        form.setValue('categoryName', categories.find(e => e.id === product.categoryId)?.name)
    }

    useEffect(() => {
        if (modalType === 'create' || modalType === 'adjust') {
            setNoEdit(false)
        } else {
            setNoEdit(true)
        }

        if (product) {
            setForm(product)
        } else {
            clearForm()
        }
    }, [modalType, open])


    return (
        <Dialog open={open} onOpenChange={setOpne}>
            <DialogContent className='sm:max-w-2xl sm:max-h-[55vh] not-sm:h-[97vh] bg-card'>
                <DialogHeader className=''>
                    <DialogTitle className='flex gap-2 items-center not-sm:text-md border-b p-4'>
                        <Boxes className='text-primary' />
                        {modalType === 'create' && 'Registrar Novo Produto'}
                        {modalType === 'edit' && 'Editar Produto'}
                        {modalType === 'adjust' && 'Ajustar Stock'}
                        {modalType === 'view' && 'Detalhes do Produto'}
                    </DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} >
                        <DialogDescription className="flex flex-col justify-start">
                            {(modalType === 'create' || modalType === 'edit' || modalType === 'view') && (
                                <div className='grid gap-4 not-sm:space-y-2'>
                                    <div className="grid sm:grid-cols-2 not-sm:space-y-3">
                                        <FormField
                                            name="name"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Nome</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={FileText}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        readOnly={noEdit}
                                                        autoComplete='name'
                                                        placeholder="Nome"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="type"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Tipo</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={ShoppingBag}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        readOnly={noEdit}
                                                        placeholder="Tipo do Produto"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="grid sm:grid-cols-2 not-sm:space-y-3">
                                        <FormField
                                            name="size"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Tamanho</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={FileAxis3dIcon}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        readOnly={noEdit}
                                                        placeholder="Tamanho"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            name="color"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Cor</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={FileChartPieIcon}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        readOnly={noEdit}
                                                        placeholder="Cor"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>


                                    <div className="flex gap-2">
                                        <div className="w-[90%]">
                                            {(categoryName || modalType === 'view') ? <FormField
                                                name="categoryName"
                                                control={form.control}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        {modalType === 'view' ?
                                                            <Label>Categória</Label>
                                                            : undefined}
                                                        <InputWithIcon
                                                            icon={ShoppingCart}
                                                            {...field}
                                                            className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                            readOnly={noEdit}
                                                            not_edit
                                                            placeholder='Categória'
                                                        />
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            /> : <FormField
                                                name="categoryId"
                                                control={form.control}
                                                render={({ field }) => (
                                                    <FormItem className='ml-7'>
                                                        <ComboSelect
                                                            {...field}
                                                            options={categories.map(c => {
                                                                return {
                                                                    label: c.name,
                                                                    value: c.id
                                                                }
                                                            })}
                                                            onValueChange={field.onChange}
                                                            placeholder='Categória'

                                                        />
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />}
                                        </div>
                                        {!noEdit && <Button type='button' size={'icon'} variant={'secondary'} onClick={(e) => {
                                            e.preventDefault()
                                            setCategoryName(!categoryName)
                                            categoryName ? form.setValue('categoryId', '') : form.setValue('categoryName', '')
                                        }}> {categoryName ? <X /> : <Plus />} </Button>}
                                    </div>

                                    <div className="grid grid-cols-2">
                                        <FormField
                                            name="price"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Preço</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={BadgeDollarSign}
                                                        type="number"
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        not_edit
                                                        readOnly={noEdit}
                                                        placeholder="Preço"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            name="stock"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Stock</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        icon={Boxes}
                                                        type="number"
                                                        placeholder="Stock inicial"
                                                        readOnly={modalType === 'edit' || modalType === 'view'}
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 mb-10">
                                        <FormField
                                            name="middleStock"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Stock médio</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        icon={ShoppingBasket}
                                                        type="number"
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        not_edit
                                                        readOnly={noEdit}
                                                        placeholder="Stock médio"
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            name="slowStock"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    {modalType === 'view' ?
                                                        <Label>Stock Baixo</Label>
                                                        : undefined}
                                                    <InputWithIcon
                                                        {...field}
                                                        not_edit
                                                        className={`text-black dark:text-white ${modalType === 'view' ? 'border-none' : ''}`}
                                                        icon={ShoppingBasket}
                                                        type="number"
                                                        placeholder="Stock baixo"
                                                        readOnly={noEdit}
                                                    />
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                </div>
                            )}
                            {modalType === 'adjust' && (
                                <FormField
                                    name="stock"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <InputWithIcon
                                                {...field}
                                                not_edit
                                                icon={Box}
                                                type="number"
                                                placeholder="Stock inicial"
                                                readOnly={loading}
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            )}
                        </DialogDescription>


                        <DialogFooter>
                            {modalType === 'create' ? <Button className='w-full' type='submit' disabled={loading} >
                                Registrar Produto
                                {loading ? <Loader2 className='animate-spin' /> : <Save />}
                            </Button> : modalType === 'edit' ?
                                noEdit ?
                                    <Button className='text-end' variant={'secondary'} type='button' onClick={(e) => {
                                        e.preventDefault()
                                        setNoEdit(false)
                                    }}>
                                        Editar Produto
                                        <FileEdit />
                                    </Button> :
                                    <div className='flex items-center justify-end gap-6'>
                                        <Button className='text-end' variant={'destructive'} type='button' onClick={(e) => {
                                            e.preventDefault()
                                            setNoEdit(true)
                                            product ? setForm(product) : clearForm()
                                        }}>
                                            Cancelar
                                            <X />
                                        </Button>
                                        <Button className='' type='submit' disabled={loading}>
                                            Salvar
                                            {loading ? <Loader2 className='animate-spin' /> : <Save />}
                                        </Button>
                                    </div>
                                : undefined}
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
