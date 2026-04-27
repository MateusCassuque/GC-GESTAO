"use client"

import { Form, FormDescription, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatCurrency } from "@/lib/utils"
import { useStockMovement } from "@/store/stock/useStockModal"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import z from "zod"
import { ModalFooter } from "../../orders/components/OrderModal/components/ModalFooter"
import { TextAreaWithIcon } from "@/components/lib"
import { FileText } from "lucide-react"
import { useStock } from "@/store"
import { toast } from "sonner"

const schema = z.object({
    name: z.string().min(2, 'obrigatório'),
    price: z.string().min(1, 'Obrigatório'),
    description: z.string().optional(),
})

type SchemaType = z.infer<typeof schema>

export default function StepProductEdit() {
    const { newProductData, closeModal, product } = useStockMovement()
    const { updateProduct, loading, } = useStock()

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: product?.name || '',
            price: product?.price.toFixed(),
            description: product?.description
        }
    })

    const handleSubmit = form.handleSubmit(async (data: SchemaType) => {
        if (!product) return toast.error('Seleciona o produto')
        const res = await updateProduct(product.id, {
            ...data,
            price: parseInt(data.price),
        })

        if (res) closeModal()
    })

    return (
        <div className="">

            <Form {...form}> <form onSubmit={handleSubmit}>
                <div className="space-y-6">
                    <FormField
                        name="name"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <Label>Nome do Produto <span className="text-red-500">*</span> </Label>
                                <Input
                                    {...field}
                                    type="text"
                                    placeholder="Nome do Produto"
                                    className="w-full"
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
                                <Label>Preço de Venda <span className="text-red-500">*</span></Label>
                                <Input
                                    {...field}
                                    type="number"
                                    placeholder="Preço a praticar"
                                    className="w-full"
                                />
                                <FormMessage />
                                {/* <FormDescription className="text-red-500">*</FormDescription> */}
                            </FormItem>
                        )}
                    />

                    <FormField
                        name="description"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem>
                                <TextAreaWithIcon
                                    icon={FileText}
                                    {...field}
                                    placeholder="Detalhes do Produto"
                                />
                                <FormMessage />
                                <FormDescription>Descrição do Produto</FormDescription>
                            </FormItem>
                        )}
                    />
                </div>

                <ModalFooter
                    loading={loading}
                    stepSended={newProductData?.notLot ? 2 : 1}
                    onCancel={closeModal}
                    onNext={() => { handleSubmit() }}
                    onPrev={() => { }}
                    textButton="Proximo"
                    notSave
                />
            </form> </Form>

        </div>
    )
}