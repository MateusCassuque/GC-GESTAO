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

const schema = z.object({
    deliveryManId: z.string().nonempty(),
    productId: z.string().nonempty(),
    quantity: z.string().nonempty()
})

type schemaType = z.infer<typeof schema>
export function DeliveryStockModal({ stock }: any) {
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const { loading, assignStockToDeliveryMan } = useStock()
    const { open, closeModal, typeModal } = useDeliveryStock()
    const { products, loadProducts } = useOrderModal()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            deliveryManId: '',
            productId: '',
            quantity: '0'
        }
    })


    const handleProductSelect = (index: number, productId: string) => {
        form.setValue('productId', productId)
    }

    const prId = form.watch('productId')

    const max = useMemo(() => {
        return products.find(e => e.id === prId)?.stock || 0
    }, [prId])

    useEffect(() => {
        if (currentStore?.id) loadProducts(currentStore.id)
    }, [currentStore])

    // Reset ao reabrir
    useEffect(() => {
        form.reset()
    }, [typeModal])


    const handleSubmit = form.handleSubmit(async (data: schemaType) => {
        if (currentStore?.id) {
            if (currentUser?.id && (currentUser.role === 'ADMIN' || currentUser.role === 'STORE_OWNER')) {
                const res = await assignStockToDeliveryMan(data.deliveryManId, data.productId, parseInt(data.quantity), currentStore.id)
                if (res) closeModal()
            } else {
                toast.error('Usuário não autorizado')
                return
            }
        } else {
            toast.warning('ID da loja não fornecido, actualiza a página')
            return
        }
    })

    return (
        <Dialog open={open} onOpenChange={closeModal}>

            <DialogContent className="min-w-[35%] bg-card">
                <DialogHeader>
                    <DialogTitle className={`border-b p-4 mb-7`}>
                        {typeModal === 'ASSIGN' ? 'Atribuir Entrega'
                            : typeModal === 'TRANSFER' ? 'Transferir Stock'
                                : 'Devolver para Loja'}
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                    <Form {...form}> <form onSubmit={handleSubmit} className="gap-4 space-y-4">

                        <DeliverySearch form={form} />

                        <ProductItem
                            key={'proSelect'}
                            form={form}
                            index={0}
                            onProductSelect={handleProductSelect}
                            onRemove={() => { }}
                            showRemove={false}
                            productOnly
                        />

                        <FormField
                            control={form.control}
                            name='quantity'
                            render={({ field }) => (
                                <FormItem>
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

                        <Button
                            className="w-full"
                            type="submit"
                            disabled={loading}
                        >
                            {/* Confirmar Devolução */}
                            Salvar
                            {loading ? <Loader2 className="animate-spin" /> : <Save />}
                        </Button>
                    </form> </Form>
                </div>
            </DialogContent>
        </Dialog>
    )
}