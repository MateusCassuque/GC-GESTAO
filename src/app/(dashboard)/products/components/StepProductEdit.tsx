'use client'

import { FileText, Info, Package, Tag } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { toast } from 'sonner'
import {
    Form,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { useStock } from '@/store'
import { useStockMovement } from '@/store/stock/useStockModal'
import { FieldInput, FieldTextarea } from './product-form-field'
import { ProductStepFooter } from './product-step-footer'

const schema = z.object({
    name: z.string().trim().min(2, 'O nome deve ter pelo menos 2 caracteres'),
    price: z
        .string()
        .min(1, 'O preço é obrigatório')
        .refine(value => {
            const parsed = Number.parseFloat(value.replace(',', '.'))
            return Number.isFinite(parsed) && parsed > 0
        }, 'Indique um preço válido'),
    description: z.string().optional(),
})

type SchemaType = z.infer<typeof schema>

export default function StepProductEdit() {
    const { closeModal, product } = useStockMovement()
    const { updateProduct, loading } = useStock()

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: product?.name || '',
            price:
                product?.price !== undefined
                    ? String(product.price)
                    : '',
            description: product?.description || '',
        },
    })

    const handleSubmit = form.handleSubmit(async data => {
        if (!product) {
            toast.error('Seleciona o produto')
            return
        }

        const res = await updateProduct(product.id, {
            name: data.name.trim(),
            price: Number.parseFloat(data.price.replace(',', '.')),
            description: data.description?.trim() || undefined,
        })

        if (res) closeModal()
    })

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={handleSubmit}
                    className="flex-1 px-4 py-4 sm:px-6 sm:py-5"
                >
                    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                            <Info className="size-4" />
                        </span>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                            Actualize os dados principais do produto. O stock e o histórico de
                            movimentos não são alterados por esta edição.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <FormField
                            name="name"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Nome do produto{' '}
                                        <span className="text-destructive">*</span>
                                    </FormLabel>
                                    <FieldInput
                                        {...field}
                                        icon={Package}
                                        placeholder="Nome do produto"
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
                                    <FormLabel>
                                        Preço de venda{' '}
                                        <span className="text-destructive">*</span>
                                    </FormLabel>
                                    <FieldInput
                                        {...field}
                                        icon={Tag}
                                        type="number"
                                        min={0}
                                        step="0.01"
                                        placeholder="0,00"
                                        suffix="AOA"
                                    />
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="description"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Descrição</FormLabel>
                                    <FieldTextarea
                                        {...field}
                                        icon={FileText}
                                        placeholder="Detalhes do produto"
                                    />
                                    <FormMessage />
                                    <FormDescription>
                                        Opcional — aparece na página do produto.
                                    </FormDescription>
                                </FormItem>
                            )}
                        />
                    </div>
                </form>
            </Form>

            <ProductStepFooter
                loading={loading}
                onCancel={closeModal}
                onNext={() => handleSubmit()}
                nextLabel="Guardar alterações"
                nextIcon="save"
                hint="As alterações ficam visíveis assim que guardar."
            />
        </>
    )
}
