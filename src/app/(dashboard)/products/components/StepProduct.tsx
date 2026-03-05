"use client"
import { useState } from "react"
import { useStockMovement } from "@/store/stock/useStockModal"
import { Button } from '@/components/ui/button'
import { FileAxis3dIcon, FileChartPieIcon, Plus, ShoppingBag, ShoppingBasket, ShoppingCart, X } from 'lucide-react'
import { InputWithIcon } from '@/components/lib'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { ComboSelect } from './comboSelect'
import { useStock, useStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { types } from "./StepMovementType"
import z from 'zod'


const schemaCategories = z.object({ name: z.string() })
type schemaCategoriesTypes = z.infer<typeof schemaCategories>

const schema = z.object({
    categoryId: z.string().optional(),
    expiryAt: z.string().optional(),
    categoryName: z.string().optional(),
    type: z.string().optional(),
    size: z.string().optional(),
    color: z.string().optional(),
    middleStock: z.string().optional(),
    slowStock: z.string().optional(),
})

type schemaType = z.infer<typeof schema>

export default function StepProduct() {
    const { typeModal: type, setStep, categories, newProductData, type: typeMove, closeModal } = useStockMovement()

    const { loading, adjustStock, createProduct, updateProduct } = useStock()
    const [categoryName, setCategoryName] = useState(false)
    const [noEdit, setNoEdit] = useState(false)

    const { currentStore } = useStore()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            categoryId: '',
            type: '',
            size: '',
            color: '',
        }
    })

    const handleSubmit = form.handleSubmit(async (data: schemaType) => {
        if (currentStore?.id) {

            if (!data.categoryId && !data.categoryName) {
                form.setFocus('categoryId')
                toast.warning('Seleciona ou informa a categória')
                return
            }

            const normalData = {
                middleStock: Number.parseInt(data.middleStock || ''),
                slowStock: Number.parseInt(data.slowStock || ''),
                categoryId: data.categoryId,
                categoryName: data.categoryName,
                storeId: currentStore.id,
                color: data.color,
                size: data.size,
                type: data.type,
            }

            if (type === 'EDIT' && true) {
                // const res = await updateProduct(product.id, { ...normalData })
                // if (res) {
                //     setOpne(false)
                // }
                // return
            }

            if (type === 'CREATE') {
                const res = await createProduct({
                    ...normalData,
                    name: newProductData?.name || '',
                    cost: newProductData?.cost || 0,
                    price: newProductData?.price || 0,
                    stock: newProductData?.stock || 0,
                    storeId: currentStore.id,
                    images: []
                })

                if (res) {
                    // clearForm()
                    closeModal()
                    return
                }
            }
        } else toast.warning('Id do Loja não fornecido, actualiza a página')
    })

    // const clearForm = () => {
    //     form.setValue('categoryId', '')
    //     form.setValue('categoryName', '')

    //     form.setValue('slowStock', '')
    //     form.setValue('middleStock', '')
    //     form.setValue('type', '')
    //     form.setValue('color', '')
    //     form.setValue('size', '')
    // }

    // const setForm = (product: IProduto) => {
    //     form.setValue('categoryId', product?.categoryId || '')

    //     form.setValue('slowStock', product.slowStock.toString())
    //     form.setValue('middleStock', product.middleStock.toString())
    //     form.setValue('type', product?.type || '')
    //     form.setValue('color', product?.color || '')
    //     form.setValue('size', product?.size || '')

    //     // form.setValue('categoryName', categories.find(e => e.id === product.categoryId)?.name)
    // }



    // useEffect(() => {
    //     // fetch produtos do store
    //     fetch("/api/products")
    //         .then(r => r.json())
    //         .then(setProducts)
    // }, [])

    // useEffect(() => {
    //     if (type === "ADJUSTMENT_OUT" && productId) {
    //         fetch(`/api/stock/lot-preview?productId=${productId}`)
    //             .then(r => r.json())
    //             .then(setLotPreview)
    //     }
    // }, [type, productId])

    return (
        <Form {...form}>
            <form onSubmit={handleSubmit} >
                <div className="grid gap-2 m-5 sm:grid-cols-2 overflow-auto">
                    <div className='grid gap-4 not-sm:space-y-2'>
                        <FormField
                            name="type"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    {type === 'VIEW' ?
                                        <Label>Tipo</Label>
                                        : undefined}
                                    <InputWithIcon
                                        {...field}
                                        icon={ShoppingBag}
                                        not_edit
                                        className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
                                        readOnly={noEdit}
                                        placeholder="Tipo do Produto"
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="size"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    {type === 'VIEW' ?
                                        <Label>Tamanho</Label>
                                        : undefined}
                                    <InputWithIcon
                                        {...field}
                                        icon={FileAxis3dIcon}
                                        not_edit
                                        className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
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
                                    {type === 'VIEW' ?
                                        <Label>Cor</Label>
                                        : undefined}
                                    <InputWithIcon
                                        {...field}
                                        icon={FileChartPieIcon}
                                        not_edit
                                        className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
                                        readOnly={noEdit}
                                        placeholder="Cor"
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />


                        <div className="flex gap-2">
                            <div className="w-[90%]">
                                {(categoryName || type === 'VIEW') ? <FormField
                                    name="categoryName"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            {type === 'VIEW' ?
                                                <Label>Categória</Label>
                                                : undefined}
                                            <InputWithIcon
                                                icon={ShoppingCart}
                                                {...field}
                                                className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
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

                        {/* <div className="grid grid-cols-2">
                                <FormField
                                    name="price"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            {type === 'VIEW' ?
                                                <Label>Preço</Label>
                                                : undefined}
                                            <InputWithIcon
                                                {...field}
                                                icon={BadgeDollarSign}
                                                type="number"
                                                className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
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
                                            {type === 'VIEW' ?
                                                <Label>Stock</Label>
                                                : undefined}
                                            <InputWithIcon
                                                {...field}
                                                not_edit
                                                className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
                                                icon={Boxes}
                                                type="number"
                                                placeholder="Stock inicial"
                                                readOnly={type === 'EDIT' || type === 'VIEW'}
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div> */}

                        <div className="grid grid-cols-2 mb-10">
                            <FormField
                                name="middleStock"
                                control={form.control}
                                render={({ field }) => (
                                    <FormItem>
                                        {type === 'VIEW' ?
                                            <Label>Stock médio</Label>
                                            : undefined}
                                        <InputWithIcon
                                            {...field}
                                            icon={ShoppingBasket}
                                            type="number"
                                            className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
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
                                        {type === 'VIEW' ?
                                            <Label>Stock Baixo</Label>
                                            : undefined}
                                        <InputWithIcon
                                            {...field}
                                            not_edit
                                            className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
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


                        <FormField
                            name="expiryAt"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    {type === 'VIEW' ?
                                        <Label>Data de validade</Label>
                                        : undefined}
                                    <Input
                                        {...field}
                                        className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
                                        type="date"
                                        placeholder="Data de validade"
                                        readOnly={noEdit}
                                    />
                                    <FormMessage />
                                    <FormDescription>Data de válidade, se aplicavél.</FormDescription>
                                </FormItem>
                            )}
                        />
                    </div>


                    <div className="p-4 border rounded-lg bg-gray-50 dark:bg-gray-800 space-y-2 not-sm:my-10">
                        <h3 className="text-2xl text-center font-medium" >{'Resumo'.toUpperCase()}</h3>
                        <p className="border-b p-2 flex justify-between">Produto: <span className={``}>
                            {newProductData?.name}
                        </span></p>

                        <p className="border-b p-2 flex justify-between">Custo Unitário: <span className={"font-normal"}>
                            {formatCurrency(newProductData?.cost || 0)}
                        </span></p>

                        <p className="border-b p-2 flex justify-between">Preço de Venda: <span className={"text-green-600"}>
                            {formatCurrency(newProductData?.price || 0)}
                        </span></p>

                        <p className="border-b p-2 flex justify-between">
                            <span className="">Quantidade:</span> <span className={"font-normal"}>{newProductData?.stock}</span>
                        </p>

                        <p className="border-b p-2 flex justify-between">
                            <span className="">Tipo:</span> <span className={"font-normal"}>{types.find(e => e.value === typeMove)?.label}</span>
                        </p>

                        {/* <p className="border-b p-2 flex justify-between">
                            <span className="">Quantidade</span> <span className={"font-normal"}>{newProductData?.stock}</span>
                        </p> */}


                        {/* {price ? <p className={`mx-auto m-4 flex flex-col justify-center items-center ${margin >= 25 ? " font-normal bg-green-600" : "bg-red-600"} border shadow-lg py-10 px-4 w-fit rounded-2xl text-white`}>
                                                    <span className="">Lucro Total</span>
                                                    <span className={`text-2xl `}>{formatCurrency(20)}</span>
                                                </p> : undefined}
                        
                                                {margin && <p className={` text-center ${margin <= 14 ? 'text-red-500' : (margin > 15 && margin < 35) ? 'text-orange-500' : 'text-green-500'}`}>
                                                    {margin <= 14
                                                        ? <span>{margin}% de margem de Lucro, muito baixa, considere recalcular</span>
                                                        : (margin >= 15 && margin < 35) ? <span>{margin}% de margem de Lucro, arriscado, mas está bom</span>
                                                            : <span>{margin}% de margem de Lucro, está optímo</span>}
                                                </p>} */}
                    </div>

                    {/* {type === 'ADJUSTMENT_IN' && (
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
                    )} */}
                </div>


                {/* <DialogFooter>
                        {type === 'CREATE' ? <Button className='w-full' type='submit' disabled={loading} >
                            Registrar Produto
                            {loading ? <Loader2 className='animate-spin' /> : <Save />}
                        </Button> : type === 'EDIT' ?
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
                                        // product ? setForm(product) : clearForm()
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
                    </DialogFooter> */}

                <ModalFooter
                    loading={loading}
                    onCancel={() => { }}
                    onPrev={() => { setStep(2) }}
                    onNext={() => { handleSubmit() }}
                    textButton="Proximo"
                    notSave
                    stepSended={2}
                />
            </form>
        </Form>
    )
}