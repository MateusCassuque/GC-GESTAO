'use client'

import { useEffect, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Package, Plus, ShoppingCart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { ProductItem } from './ProductItem'
import { ModalFooter } from '../ModalFooter'
import { useFieldArray, useForm } from 'react-hook-form'
import { CreateOrderInputStep2, createOrderSchemaStep2 } from '@/lib/validations/order'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { formatCurrency } from '@/lib/utils'
import { useUserStore } from '@/store'
import type { IProduto } from '@/types'

type ItemValues = CreateOrderInputStep2['items'][number]

const emptyItem: ItemValues = {
    productId: '',
    lotId: '',
    quantity: 1,
    price: 0,
    name: '',
}

function buildInitialItems(
    mode: string,
    editingOrder: ReturnType<typeof useOrderModal>['editingOrder'],
    createOrderItems?: ItemValues[]
): ItemValues[] {
    if (mode === 'edit' && editingOrder?.items?.length) {
        return editingOrder.items.map((item) => ({
            productId: item.productId || item.product?.id || '',
            lotId: item.lotId || '',
            quantity: item.quantity,
            price: item.price,
            name: item.name || item.product?.name || '',
        }))
    }

    if (createOrderItems?.length) {
        return createOrderItems.map((item) => ({ ...emptyItem, ...item }))
    }

    return [{ ...emptyItem }]
}

export function ProductsStep() {
    const { products, product, setStep, setDirection, isOpen, mode, editingOrder, closeModal, isSaving } = useOrderModal()
    const { setOrderData, createOrderData } = useCreateOrderModal()
    const { currentUser } = useUserStore()

    const initialItems = useMemo(
        () => buildInitialItems(mode, editingOrder, createOrderData?.items as ItemValues[] | undefined),
        [mode, editingOrder, createOrderData?.items]
    )

    const form = useForm<CreateOrderInputStep2>({
        resolver: zodResolver(createOrderSchemaStep2),
        defaultValues: {
            items: initialItems,
        },
        mode: 'onSubmit',
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'items',
    })

    // Reinicializa sempre que o modal abre (ou o pedido em edição muda)
    useEffect(() => {
        if (!isOpen) return
        form.reset({ items: initialItems })
    }, [isOpen, form, initialItems])

    const watchedItems = form.watch('items')
    const subtotal = useMemo(
        () =>
            (watchedItems || []).reduce(
                (acc, item) => acc + (Number(item?.price) || 0) * (Number(item?.quantity) || 0),
                0
            ),
        [watchedItems]
    )
    const units = useMemo(
        () => (watchedItems || []).reduce((acc, item) => acc + (Number(item?.quantity) || 0), 0),
        [watchedItems]
    )

    const selectableProducts = useMemo<IProduto[]>(() => {
        if (mode === 'buy' && product) return [product]
        return products
    }, [mode, product, products])

    const lockedProduct = mode === 'buy' ? product : undefined

    const handleProductSelect = (index: number, selected: IProduto) => {
        const firstAvailableLot = selected.lots?.find((lot) => lot.quantity > 0)

        form.setValue(`items.${index}.productId`, selected.id, { shouldDirty: true })
        form.setValue(`items.${index}.name`, selected.name, { shouldDirty: true })
        form.setValue(`items.${index}.lotId`, firstAvailableLot?.id || '', { shouldDirty: true })
        form.setValue(`items.${index}.price`, firstAvailableLot?.sallerPrice ?? selected.price ?? 0, {
            shouldDirty: true,
        })
        form.setValue(`items.${index}.quantity`, 1, { shouldDirty: true })
        form.clearErrors(`items.${index}`)
    }

    const handleLotSelect = (index: number, selected: IProduto, lot: IProduto['lots'][number]) => {
        const currentQuantity = Number(form.getValues(`items.${index}.quantity`)) || 1
        const maxQuantity = Math.max(1, lot.quantity)

        form.setValue(`items.${index}.productId`, selected.id, { shouldDirty: true })
        form.setValue(`items.${index}.name`, selected.name, { shouldDirty: true })
        form.setValue(`items.${index}.lotId`, lot.id, { shouldDirty: true })
        form.setValue(`items.${index}.price`, lot.sallerPrice ?? selected.price ?? 0, { shouldDirty: true })
        form.setValue(`items.${index}.quantity`, Math.min(currentQuantity, maxQuantity), { shouldDirty: true })
        form.clearErrors(`items.${index}`)
    }

    const nextSubmit = form.handleSubmit((data: CreateOrderInputStep2) => {
        const items = data.items.map((item) => ({
            ...item,
            name:
                item.name ||
                selectableProducts.find((p) => p.id === item.productId)?.name ||
                '',
        }))

        const totalItems = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
        const storeId = createOrderData?.storeId || product?.storeId

        if (mode === 'buy') {
            if (currentUser?.customer?.id) {
                setOrderData({
                    items,
                    subtotal: totalItems,
                    total: totalItems,
                    storeId,
                    customerId: currentUser.customer.id,
                })
                setStep(3)
            } else {
                setOrderData({
                    items,
                    subtotal: totalItems,
                    total: totalItems,
                    storeId,
                    customerId: undefined,
                    customer: undefined,
                })
                setStep(0)
            }
        } else {
            setOrderData({
                items,
                subtotal: totalItems,
                total: totalItems,
            })
            setStep(3)
        }

        setDirection(1)
    })

    const addItem = () => {
        append({ ...emptyItem })
    }

    const goBack = () => {
        if (mode === 'buy') {
            closeModal()
            return
        }
        setStep(1)
        setDirection(-1)
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <ShoppingCart className="size-4" />
                    </span>
                    <div className="min-w-0">
                        <h3 className="text-base font-semibold leading-tight tracking-tight">
                            Produtos do pedido
                        </h3>
                        <p className="mt-0.5 text-sm text-muted-foreground">
                            {lockedProduct
                                ? 'Confirme a variação e a quantidade do produto.'
                                : 'Adicione os produtos, escolha a variação e defina a quantidade.'}
                        </p>
                    </div>
                </div>
                <Badge variant="secondary" className="shrink-0 tabular-nums">
                    {fields.length} {fields.length === 1 ? 'item' : 'itens'}
                </Badge>
            </div>

            <Form {...form}>
                <form onSubmit={nextSubmit} className="space-y-3">
                    <AnimatePresence initial={false}>
                        {fields.map((field, index) => (
                            <ProductItem
                                key={field.id}
                                form={form}
                                index={index}
                                products={selectableProducts}
                                lockedProduct={lockedProduct}
                                onProductSelect={handleProductSelect}
                                onLotSelect={handleLotSelect}
                                onRemove={() => remove(index)}
                                showRemove={fields.length > 1}
                            />
                        ))}
                    </AnimatePresence>

                    {form.formState.errors.items?.message ? (
                        <p className="text-sm font-medium text-destructive">
                            {form.formState.errors.items.message}
                        </p>
                    ) : null}

                    {!lockedProduct ? (
                        <Button
                            type="button"
                            variant="outline"
                            className="h-11 w-full justify-center rounded-xl border-dashed"
                            onClick={addItem}
                        >
                            <Plus className="size-4" />
                            Adicionar produto
                        </Button>
                    ) : null}

                    <div className="flex flex-col gap-2 rounded-2xl border bg-muted/20 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Package className="size-4" />
                            <span>
                                {units} {units === 1 ? 'unidade' : 'unidades'}
                                {fields.length > 0 ? ` · ${fields.length} ${fields.length === 1 ? 'item' : 'itens'}` : ''}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Subtotal
                            </span>
                            <span className="text-lg font-semibold tabular-nums text-primary">
                                {formatCurrency(subtotal)}
                            </span>
                        </div>
                    </div>
                </form>
            </Form>

            <ModalFooter
                loading={isSaving}
                onCancel={closeModal}
                onPrev={goBack}
                onNext={() => nextSubmit()}
            />
        </motion.div>
    )
}
