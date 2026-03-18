"use client"
import { useEffect, useState } from "react"
import { useStockMovement } from "@/store/stock/useStockModal"
import { Button } from '@/components/ui/button'
import { FileAxis3dIcon, FileChartPieIcon, FileText, Plus, ShoppingBag, ShoppingBasket, ShoppingCart, Text, Trash2, X } from 'lucide-react'
import { InputWithIcon, TextAreaWithIcon } from '@/components/lib'
import { Form, FormDescription, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { useFieldArray, useForm } from 'react-hook-form'
import { ComboSelect } from './comboSelect'
import { useStock, useStore } from '@/store'
import { zodResolver } from '@hookform/resolvers/zod'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Input } from "@/components/ui/input"
import { formatCurrency } from "@/lib/utils"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { typesMove } from "./StepMovementType"
import z, { string } from 'zod'
import { Checkbox } from "@/components/ui/checkbox"
import StepProductHelp from "./StepProductHelp"


const schemaCategories = z.object({ name: z.string() })
type schemaCategoriesTypes = z.infer<typeof schemaCategories>


const items = z.object({
    key: z.string().optional(),
    valor: z.string().optional(),
})

const schema = z.object({
    categoryId: z.string().optional(),
    expiryAt: z.string().optional(),
    categoryName: z.string().optional(),
    type: z.string().optional(),
    size: z.string().optional(),
    color: z.string().optional(),
    middleStock: z.string().optional(),
    slowStock: z.string().optional(),
    description: z.string().optional(),
    variante: z.array(items).optional()
})


const schema2 = z.object({
    quantity: z.string(),
    newCost: z.boolean().optional()

})

type schemaType = z.infer<typeof schema>
type schemaType2 = z.infer<typeof schema2>

export default function StepProduct() {
    const { typeModal: type, setStep, setLarge, setNewProductData, categories, newProductData, type: typeMove, product, closeModal } = useStockMovement()
    const lot = product?.lots?.find((lt) => lt.id === newProductData?.lotId)
    const { loading, createProduct } = useStock()
    const [categoryName, setCategoryName] = useState(false)
    const [noEdit, setNoEdit] = useState(false)

    const { currentStore } = useStore()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            categoryId: newProductData?.categoryId || newProductData?.categoryName || '',
            type: newProductData?.type || '',
            size: newProductData?.size || '',
            color: newProductData?.color || '',
            variante: [{ key: '', valor: '' }],
            description: newProductData?.description || ''
        }
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'variante',
    })


    const form2 = useForm<schemaType2>({
        resolver: zodResolver(schema2),
    })

    const newCost = form2.watch('newCost')


    useEffect(() => {
        setLarge(newCost || false)
    }, [newCost])


    const handleSubmit = (newProductData?.notLot || type === 'CREATE')
        ? form.handleSubmit(async (data: schemaType) => {
            if (currentStore?.id) {

                if (type === 'CREATE' && !data.categoryId && !data.categoryName) {
                    form.setFocus('categoryId')
                    toast.warning('Seleciona ou informa a categória')
                    return
                }

                const variante = data.variante
                variante?.unshift({ key: 'cor', valor: data.color })
                variante?.unshift({ key: 'tamanho', valor: data.size })
                variante?.unshift({ key: 'tipo', valor: data.type })

                const normalData = {
                    middleStock: Number.parseInt(data.middleStock || ''),
                    slowStock: Number.parseInt(data.slowStock || ''),
                    categoryId: data.categoryId,
                    categoryName: data.categoryName,
                    storeId: currentStore.id,
                    variante,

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
                    setNewProductData({
                        ...normalData,
                        images: [],
                        description: data.description
                    })

                    setStep(4)
                }
            } else toast.warning('Id do Loja não fornecido, actualiza a página')
        })
        : !newCost ? form2.handleSubmit(async (data: schemaType2) => {
            if (currentStore?.id) {

                if (type === 'AJUST' && product) {
                    setNewProductData({ stock: parseInt(data.quantity) })
                    setStep(4)
                    return
                }
            } else toast.warning('Id do Loja não fornecido, actualiza a página')
        }) : undefined


    return (
        <>
            <div className={`${!newProductData?.notLot ? 'grid gap-2 m-5 items-center' : ''} my-4 overflow-auto`}>
                {(!newProductData?.lotId && !newProductData?.notLot) ? <Form {...form} key={'new'}>
                    <form onSubmit={handleSubmit} >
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

                            {fields.map((field, index) => (
                                <div className="flex items-center gap-2">
                                    <FormField
                                        name="variante"
                                        control={form.control}
                                        render={() => (
                                            <FormItem>
                                                <div className="grid grid-cols-2" key={field.id}>
                                                    <InputWithIcon
                                                        key={`${field.id}-${index}`}
                                                        icon={Text}
                                                        not_edit
                                                        className=""
                                                        placeholder="nome"
                                                        onChange={(e) => {
                                                            form.setValue(`variante.${index}.key`, e.target.value)
                                                        }}
                                                    />

                                                    <InputWithIcon
                                                        key={`${field.id}-${index}`}
                                                        icon={Text}
                                                        not_edit
                                                        className=""
                                                        placeholder="Valor"
                                                        onChange={(e) => {
                                                            form.setValue(`variante.${index}.valor`, e.target.value)
                                                        }}
                                                    />
                                                </div>
                                            </FormItem>
                                        )}
                                    />
                                    <Button
                                        size={'icon'}
                                        variant={'outline'}
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            e.preventDefault()

                                            fields.length && (fields.length - (index + 1)) != 0
                                                ? remove(index)
                                                : append({ key: '', valor: '' })
                                        }}
                                    > {(fields.length && (fields.length - (index + 1)) != 0) ? <Trash2 /> : <Plus />} </Button>
                                </div>
                            ))}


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

                            <FormField
                                name="description"
                                control={form.control}
                                render={({ field }) => (
                                    <FormItem>
                                        {type === 'VIEW' ?
                                            <Label>Detalhes</Label>
                                            : undefined}
                                        <TextAreaWithIcon
                                            icon={FileText}
                                            not_edit
                                            className=""
                                            {...field}
                                            placeholder="Detalhes do Produto"
                                        />
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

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

                    </form>
                </Form> : newProductData.lotId ? <Form {...form2} key={'ajust'}>
                    <form onSubmit={handleSubmit} >
                        <div className='grid gap-4 not-sm:space-y-2'>
                            {newCost ? <StepProductHelp /> : <FormField
                                name="quantity"
                                control={form2.control}
                                render={({ field }) => (
                                    <FormItem>
                                        <Label>Quantidade:</Label>
                                        <InputWithIcon
                                            type="number"
                                            min={1}
                                            {...field}
                                            icon={ShoppingBag}
                                            not_edit
                                            className={`text-black dark:text-white ${type === 'VIEW' ? 'border-none' : ''}`}
                                            readOnly={noEdit}
                                            placeholder="Quantidade"
                                        />
                                        <FormMessage />
                                        <FormDescription>Quantidade a adicionar no stock</FormDescription>
                                    </FormItem>
                                )}
                            />}

                            <FormField
                                name="newCost"
                                control={form2.control}
                                render={({ field }) => (
                                    <FormItem>
                                        <div className="flex items-center gap-2 m-2">
                                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                            <Label className="text-sm text-muted-foreground font-normal"> Novo Preço / custos </Label>
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>

                    </form>
                </Form> : null}
            </div>

            {handleSubmit ? <ModalFooter
                loading={loading}
                onCancel={() => { }}
                onPrev={() => { typeMove === 'ENTRY' && type != 'CREATE' ? setStep(1) : setStep(2) }}
                onNext={() => { handleSubmit() }}

                textButton="Proximo"
                notSave
                stepSended={2}
            /> : undefined}
        </>
    )
}