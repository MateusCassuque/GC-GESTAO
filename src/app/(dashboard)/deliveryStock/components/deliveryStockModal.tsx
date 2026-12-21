"use client"

import { useEffect, useMemo } from "react"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { returnDeliveryStock } from "@/db/stock/returnStockFromDelivery"
import { useDeliveryStock } from "@/store/stock/useDeliveryStockModal"
import { DeliverySearch } from "../../orders/components/OrderModal/components/delivery/deliverySearch"
import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { ProductItem } from "../../orders/components/OrderModal/components/ProductsStep/ProductItem"
import { useOrderModal } from "@/store/orderModalStore"
import { useStock, useStore, useUserStore } from "@/store"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { Loader2, Save } from "lucide-react"
import { Label } from "@/components/ui/label"
import { POSProductSelector } from "@/components/shared/superComboBox"

const schema = z.object({
    deliveryManId: z.string().optional(),
    lotId: z.string().optional(),
    productId: z.string().optional(),
    quantity: z.string().nonempty()
})

type schemaType = z.infer<typeof schema>
export function DeliveryStockModal() {
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const { loading, assignStockToDeliveryMan, transferStockTo, returnStock } = useStock()
    const { products, loadProducts } = useOrderModal()

    const { open, closeModal, typeModal, deliveryStock, deliveryManId } = useDeliveryStock()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            deliveryManId: deliveryManId || '',
            productId: '',
            lotId: '',
            quantity: '0'
        }
    })


    const handleProductSelect = (index: number, productId: string) => {
        form.setValue('productId', productId)
    }

    const prId = form.watch('productId')

    const max = useMemo(() => {
        if (deliveryStock) { return deliveryStock.quantityRemaining }
        else return products.find(e => e.id === prId)?.stock || 0
    }, [prId, deliveryStock])

    useEffect(() => {
        if (currentStore?.id) loadProducts(currentStore.id)
    }, [currentStore])

    // Reset ao reabrir
    useEffect(() => {
        if (typeModal === 'RETURN') { form.setValue('deliveryManId', 'nada') }
        if (typeModal === 'ASSIGN') { form.setValue('deliveryManId', deliveryManId || '') }
        else
            form.reset()
    }, [typeModal])


    const handleSubmit = form.handleSubmit(async (data: schemaType) => {
        if (currentStore?.id) {
            if (typeModal === 'ASSIGN') {
                if (currentUser?.id && (currentUser.role === 'ADMIN' || currentUser.role === 'STORE_OWNER')) {
                    const res = await assignStockToDeliveryMan(data.deliveryManId || '', data.productId || '', parseInt(data.quantity), currentStore.id)
                    if (res) closeModal()
                } else {
                    toast.error('Usuário não autorizado')
                    return
                }
            }
            else if (typeModal === 'TRANSFER') {
                const res = await transferStockTo(deliveryStock?.id || '', data.deliveryManId || '', parseInt(data.quantity), currentStore.id)
                if (res) closeModal()
            } else if (typeModal === 'RETURN') {
                const res = await returnStock(deliveryStock?.id || '', parseInt(data.quantity), currentStore.id)
                if (res) closeModal()

            }
        }
        else {
            toast.warning('ID da loja não fornecido, actualiza a página')
            return
        }
    })

    return (
        <Dialog open={open} onOpenChange={closeModal}>

            <DialogContent className="bg-card sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="mb-4 border-b pb-3">
                        {typeModal === 'ASSIGN' ? 'Atribuir Entrega'
                            : typeModal === 'TRANSFER' ? 'Transferir Stock'
                                : 'Devolver para Loja'}
                    </DialogTitle>
                </DialogHeader>

                <div className="min-w-0 space-y-4 overflow-y-auto">
                    {typeModal === 'ASSIGN' ? undefined : <div className="min-w-0 space-y-1 text-sm break-words">
                        <p>{typeModal === 'RETURN' ? 'A devolver:' : 'A transferir:'} <strong>{deliveryStock?.product?.name}</strong></p>
                        <p>de: <strong>{deliveryStock?.deliveryMan?.name}</strong></p>
                    </div>}

                    <Form {...form}> <form onSubmit={handleSubmit} className="gap-4 space-y-4">

                        {typeModal === 'RETURN' ? undefined : <DeliverySearch form={form} />}

                        {typeModal != 'ASSIGN' ? undefined :
                            <>
                                <POSProductSelector products={products} onChange={(data) => {
                                    form.setValue('lotId', data.lotId)
                                    form.setValue('quantity', data.quantity.toFixed())
                                    form.setValue('productId', data.productId)
                                }} />

                                {/* <ProductItem
                                    key={'proSelect'}
                                    form={form}
                                    index={0}
                                    onProductSelect={handleProductSelect}
                                    onRemove={() => { }}
                                    showRemove={false}
                                    productOnly
                                /> */}
                            </>
                        }


                        {typeModal != 'ASSIGN' ? <FormField
                            control={form.control}
                            name='quantity'
                            render={({ field }) => (
                                <FormItem>
                                    <Label>Quantidade</Label>
                                    <Input
                                        type="number"
                                        {...field}
                                        min={1}
                                        max={max}
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                            : undefined}
                        <Button
                            className="w-full"
                            type="submit"
                            disabled={loading}
                        >
                            Salvar
                            {loading ? <Loader2 className="animate-spin" /> : <Save />}
                        </Button>
                    </form> </Form>
                </div>
            </DialogContent>
        </Dialog>
    )
}