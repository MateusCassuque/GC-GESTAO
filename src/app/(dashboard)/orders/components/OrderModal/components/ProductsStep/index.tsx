'use client'

import { motion } from 'framer-motion'
import { Package } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { ProductItem } from './ProductItem'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'
import { ModalFooter } from '../ModalFooter'
import { useFieldArray, useForm } from 'react-hook-form'
import { CreateOrderInputStep2, createOrderSchemaStep2 } from '@/lib/validations/order'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useEffect } from 'react'
import { Form } from '@/components/ui/form'
import { POSProductSelector } from '@/components/shared/superComboBox'

interface ProductsStepProps {
}

export function ProductsStep({ }: ProductsStepProps) {
    const { products, product, setStep, setDirection, isOpen, mode, editingOrder, } = useOrderModal()
    const { setOrderData, createOrderData } = useCreateOrderModal()

    const form = useForm<CreateOrderInputStep2>({
        resolver: zodResolver(createOrderSchemaStep2),
        defaultValues: {
            items: createOrderData?.items || [{ productId: '', quantity: 1, price: 0, lotId: '' }],
        },
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'items',
    })

    const handleProductSelect = (index: number, productId: string, lotId: string, price: number, quantity: number) => {
        const product = products.find(p => p.id === productId)

        if (product) {
            form.setValue(`items.${index}.productId`, productId)
            form.setValue(`items.${index}.lotId`, lotId)
            form.setValue(`items.${index}.price`, price || 0)
            form.setValue(`items.${index}.name`, product.name)
            form.setValue(`items.${index}.quantity`, quantity)
        }
    }

    // Reset ao abrir
    useEffect(() => {
        if (isOpen) {
            if ((mode === 'edit' || mode === 'view') && editingOrder) {
                form.reset({
                    items: editingOrder.items.map((item: any) => ({
                        productId: item.productId,
                        quantity: item.quantity,
                        price: item.price,
                        name: item.product?.name,
                    })),
                })
            } else {
                form.reset({
                    items: [{ productId: '', quantity: 1, price: 0 }],
                })
            }
        }
    }, [isOpen, mode, editingOrder, form])

    const nextSubmit = form.handleSubmit((data: CreateOrderInputStep2) => {
        setOrderData({
            items: data.items,
        })
        setStep(3)
        setDirection(1)
    })

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-lg font-medium">
                    <Package className="h-5 w-5" />
                    <h3>Itens do Pedido</h3>
                </div>
                <Badge variant="outline" className="text-sm">
                    {fields.length} {fields.length === 1 ? 'item' : 'itens'}
                </Badge>
            </div>

            <Form {...form}>
                <form onSubmit={nextSubmit}>
                    <div className="space-y-4">
                        <AnimatePresence>
                            {/* {fields.map((field, index) => (
                                <ProductItem
                                    key={field.id}
                                    form={form}
                                    index={index}
                                    onProductSelect={handleProductSelect}
                                    onRemove={() => remove(index)}
                                    showRemove={fields.length > 1}
                                />
                            ))} */}

                            <POSProductSelector products={mode === 'buy' && product ? [product] : products} onChange={(data) => {
                                handleProductSelect(0, data.productId, data.lotId, data.price, data.quantity)
                                setOrderData({
                                    total: data.subtotal,
                                    subtotal: data.subtotal,
                                })
                            }}
                            />

                        </AnimatePresence>

                        {/* <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={() => append({ productId: '', quantity: 1, price: 0, name: '' })}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Adicionar Produto
                        </Button> */}
                    </div>
                </form>
            </Form>


            <ModalFooter
                loading={false}
                onCancel={() => { }}
                onPrev={() => { setStep(1); setDirection(-1) }}
                onNext={() => { nextSubmit() }}
            />
        </motion.div>
    )
}