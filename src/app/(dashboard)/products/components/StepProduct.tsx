'use client'

import { useEffect, useState } from 'react'
import {
    CalendarClock,
    FileText,
    Info,
    Layers,
    Palette,
    Plus,
    Ruler,
    Shirt,
    ShoppingBag,
    Tags,
    Trash2,
} from 'lucide-react'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useStock, useStore } from '@/store'
import { useStockMovement } from '@/store/stock/useStockModal'
import { formatCurrency } from '@/lib/utils'
import { ComboSelect } from './comboSelect'
import { FieldInput, FieldTextarea } from './product-form-field'
import { ProductStepFooter } from './product-step-footer'
import { computeStockThresholds } from './product-utils'
import StepProductHelp from './StepProductHelp'

const variantSchema = z.object({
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
    description: z.string().optional(),
    variante: z.array(variantSchema).optional(),
})

const schema2 = z.object({
    quantity: z
        .string()
        .min(1, 'Informe a quantidade')
        .refine(value => {
            const parsed = Number.parseInt(value, 10)
            return Number.isInteger(parsed) && parsed > 0
        }, 'Indique um número inteiro positivo'),
    newCost: z.boolean().optional(),
})

type SchemaType = z.infer<typeof schema>
type SchemaType2 = z.infer<typeof schema2>

const toDateInputValue = (value?: Date | string) => {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    return date.toISOString().slice(0, 10)
}

export default function StepProduct() {
    const {
        typeModal: type,
        setStep,
        setNewProductData,
        categories,
        newProductData,
        type: typeMove,
        product,
        closeModal,
    } = useStockMovement()
    const { loading } = useStock()
    const { currentStore } = useStore()
    const isCreate = type === 'CREATE'

    const lot = product?.lots?.find(lt => lt.id === newProductData?.lotId)

    const initialVariants = (() => {
        const raw = Array.isArray(newProductData?.variante)
            ? (newProductData.variante as { key?: string; valor?: string }[])
            : []
        const custom = raw
            .filter(item => {
                const key = (item?.key || '').trim().toLowerCase()
                return Boolean(item?.key || item?.valor) &&
                    key !== 'tipo' &&
                    key !== 'tamanho' &&
                    key !== 'cor'
            })
            .map(item => ({
                key: item.key || '',
                valor: item.valor || '',
            }))
        return custom.length > 0 ? custom : [{ key: '', valor: '' }]
    })()

    const [categoryName, setCategoryName] = useState(
        Boolean(
            (newProductData?.categoryName && !newProductData?.categoryId) ||
                categories.length === 0
        )
    )

    const form = useForm<SchemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            categoryId: newProductData?.categoryId || '',
            categoryName: newProductData?.categoryName || '',
            type: newProductData?.type || '',
            size: newProductData?.size || '',
            color: newProductData?.color || '',
            expiryAt: toDateInputValue(newProductData?.expiryAt),
            description: newProductData?.description || '',
            variante: initialVariants,
        },
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'variante',
    })

    const form2 = useForm<SchemaType2>({
        resolver: zodResolver(schema2),
        defaultValues: {
            quantity: '',
            newCost: false,
        },
    })

    const newCost = form2.watch('newCost')

    useEffect(() => {
        if (categories.length === 0) setCategoryName(true)
    }, [categories.length])

    const handleDetailsSubmit = form.handleSubmit(data => {
        if (!currentStore?.id) {
            toast.warning('Id da loja não fornecido, actualiza a página')
            return
        }

        const hasExistingCategory = Boolean(data.categoryId)
        const hasNewCategory = Boolean(data.categoryName?.trim())

        if (!hasExistingCategory && !hasNewCategory) {
            toast.warning('Seleciona ou informa a categoria')
            if (categoryName) {
                form.setFocus('categoryName')
            }
            return
        }

        const customVariants = (data.variante || [])
            .filter(item => item.key?.trim() && item.valor?.trim())
            .map(item => ({
                key: item.key!.trim(),
                valor: item.valor!.trim(),
            }))

        const variante = [
            ...(data.type?.trim()
                ? [{ key: 'tipo', valor: data.type.trim() }]
                : []),
            ...(data.size?.trim()
                ? [{ key: 'tamanho', valor: data.size.trim() }]
                : []),
            ...(data.color?.trim()
                ? [{ key: 'cor', valor: data.color.trim() }]
                : []),
            ...customVariants,
        ]

        const expiryDate = data.expiryAt
            ? new Date(`${data.expiryAt}T00:00:00`)
            : undefined

        const thresholds = computeStockThresholds(newProductData?.stock ?? 0)

        setNewProductData({
            categoryId: hasExistingCategory ? data.categoryId : undefined,
            categoryName:
                !hasExistingCategory && hasNewCategory
                    ? data.categoryName?.trim()
                    : undefined,
            storeId: currentStore.id,
            type: data.type?.trim() || undefined,
            size: data.size?.trim() || undefined,
            color: data.color?.trim() || undefined,
            description: data.description?.trim() || undefined,
            middleStock: newProductData?.middleStock ?? thresholds.middleStock,
            slowStock: newProductData?.slowStock ?? thresholds.slowStock,
            expiryAt:
                expiryDate && !Number.isNaN(expiryDate.getTime())
                    ? expiryDate
                    : undefined,
            variante,
        })

        setStep(isCreate ? 3 : 4)
    })

    const quantityLabel =
        typeMove === 'ADJUSTMENT_OUT'
            ? 'Quantidade a retirar'
            : 'Quantidade a adicionar'
    const quantityDescription =
        typeMove === 'ADJUSTMENT_OUT'
            ? 'Unidades que serão retiradas do lote selecionado.'
            : 'Unidades que serão acrescentadas ao lote selecionado.'

    const handleQuantitySubmit = form2.handleSubmit(data => {
        if (!currentStore?.id) {
            toast.warning('Id da loja não fornecido, actualiza a página')
            return
        }

        setNewProductData({ stock: Number.parseInt(data.quantity, 10) })
        setStep(4)
    })

    const toggleCategoryMode = () => {
        if (categoryName) {
            setCategoryName(false)
            form.setValue('categoryName', '')
        } else {
            setCategoryName(true)
            form.setValue('categoryId', '')
        }
    }

    /* Ajuste de lote existente */
    if (!isCreate && newProductData?.lotId) {
        if (newCost) {
            return (
                <StepProductHelp
                    nextLabel="Rever ajuste"
                    hint="Passo 3 de 4 · Confirme os novos custos antes de rever o ajuste."
                />
            )
        }

        return (
            <>
                <Form {...form2}>
                    <form
                        onSubmit={handleQuantitySubmit}
                        className="flex-1 px-4 py-4 sm:px-6 sm:py-5"
                    >
                        <div className="mb-4 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                <Info className="size-4" />
                            </span>
                            <div>
                                <p className="text-sm font-semibold tracking-tight">
                                    Passo 3 de 4 · Quantidade do ajuste
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                    {product?.name}. O movimento será aplicado ao lote
                                    selecionado e fica registado no histórico.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/25 p-4">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                        Lote selecionado
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        #{lot?.id.slice(0, 10) || newProductData.lotId.slice(0, 10)}
                                    </p>
                                </div>
                                <div className="flex items-center gap-5 text-xs">
                                    <div>
                                        <p className="text-muted-foreground">Stock actual</p>
                                        <p className="mt-0.5 font-semibold tabular-nums">
                                            {lot?.quantity ?? '—'} un.
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Custo unitário</p>
                                        <p className="mt-0.5 font-semibold tabular-nums">
                                            {lot ? formatCurrency(lot.unitCost) : '—'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                                <FormField
                                    name="quantity"
                                    control={form2.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{quantityLabel}</FormLabel>
                                            <FieldInput
                                                {...field}
                                                icon={ShoppingBag}
                                                type="number"
                                                min={1}
                                                step="1"
                                                placeholder="Ex.: 5"
                                                suffix="un."
                                            />
                                            <FormMessage />
                                            <FormDescription>
                                                {quantityDescription}
                                            </FormDescription>
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    name="newCost"
                                    control={form2.control}
                                    render={({ field }) => (
                                        <FormItem className="mt-4">
                                            <label className="flex cursor-pointer items-start gap-3 rounded-xl border bg-muted/20 p-3 transition-colors hover:bg-muted/40">
                                                <Checkbox
                                                    checked={field.value}
                                                    onCheckedChange={field.onChange}
                                                    className="mt-0.5"
                                                />
                                                <span>
                                                    <span className="block text-sm font-medium">
                                                        Actualizar preço ou custos
                                                    </span>
                                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                                        Active esta opção se o custo unitário ou o
                                                        preço de venda deste lote também mudaram.
                                                    </span>
                                                </span>
                                            </label>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                    </form>
                </Form>

                <ProductStepFooter
                    onBack={() => setStep(2)}
                    onNext={() => handleQuantitySubmit()}
                    nextLabel="Rever ajuste"
                    hint="Passo 3 de 4 · Confirme a quantidade antes de rever o ajuste."
                />
            </>
        )
    }

    /* Novo lote criado a partir de um ajuste */
    if (!isCreate && newProductData?.notLot) {
        return <StepProductHelp />
    }

    if (!isCreate) {
        return (
            <>
                <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5">
                    <div className="rounded-2xl border bg-card p-4 text-center text-sm text-muted-foreground sm:p-6">
                        Não foi possível identificar o lote deste ajuste.
                    </div>
                </div>
                <ProductStepFooter
                    onCancel={closeModal}
                    onNext={() => setStep(1)}
                    nextLabel="Recomeçar"
                />
            </>
        )
    }

    return (
        <>
            <Form {...form}>
                <form
                    onSubmit={handleDetailsSubmit}
                    className="flex-1 px-4 py-4 sm:px-6 sm:py-5"
                >
                    <div className="mb-5 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                            <Info className="size-4" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold tracking-tight">
                                Passo 2 de 3 · Detalhes do produto
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                                Organize o produto por categoria e acrescente atributos e
                                variantes. A entrada de stock e os limites de alerta são
                                automáticos. Os campos assinalados com * são obrigatórios.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <header className="mb-4">
                                <h3 className="text-sm font-semibold tracking-tight">
                                    Classificação
                                </h3>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Escolha uma categoria existente ou crie uma nova para este produto.
                                </p>
                            </header>

                            <div className="space-y-4">
                                {categoryName ? (
                                    <FormField
                                        name="categoryName"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Nova categoria{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <div className="flex items-start gap-2">
                                                    <div className="min-w-0 flex-1">
                                                        <FieldInput
                                                            {...field}
                                                            icon={Tags}
                                                            placeholder="Ex.: Vestuário, Electrónica, Casa"
                                                        />
                                                    </div>
                                                    {categories.length > 0 ? (
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            className="h-10 rounded-xl"
                                                            onClick={toggleCategoryMode}
                                                        >
                                                            Usar existente
                                                        </Button>
                                                    ) : null}
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ) : (
                                    <FormField
                                        name="categoryId"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Categoria{' '}
                                                    <span className="text-destructive">*</span>
                                                </FormLabel>
                                                <div className="flex items-start gap-2">
                                                    <div className="min-w-0 flex-1">
                                                        <ComboSelect
                                                            options={categories.map(category => ({
                                                                label: category.name,
                                                                value: category.id,
                                                            }))}
                                                            value={field.value}
                                                            onValueChange={field.onChange}
                                                            placeholder="Selecionar categoria"
                                                            overflow
                                                        />
                                                    </div>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        className="h-10 shrink-0 rounded-xl"
                                                        onClick={toggleCategoryMode}
                                                    >
                                                        <Plus className="size-4" />
                                                        Nova
                                                    </Button>
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}

                                <FormField
                                    name="description"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Descrição</FormLabel>
                                            <FieldTextarea
                                                {...field}
                                                icon={FileText}
                                                placeholder="Descreva o produto, materiais, cuidados ou características principais..."
                                            />
                                            <FormMessage />
                                            <FormDescription>
                                                Opcional — aparece na página do produto na loja.
                                            </FormDescription>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>

                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <header className="mb-4">
                                <h3 className="text-sm font-semibold tracking-tight">
                                    Atributos e variantes
                                </h3>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Todos os campos desta secção são opcionais.
                                </p>
                            </header>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <FormField
                                    name="type"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tipo</FormLabel>
                                            <FieldInput
                                                {...field}
                                                icon={Shirt}
                                                placeholder="Ex.: Camiseta"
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
                                            <FormLabel>Tamanho</FormLabel>
                                            <FieldInput
                                                {...field}
                                                icon={Ruler}
                                                placeholder="Ex.: M, 42"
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
                                            <FormLabel>Cor</FormLabel>
                                            <FieldInput
                                                {...field}
                                                icon={Palette}
                                                placeholder="Ex.: Azul"
                                            />
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="mt-5">
                                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <Label className="text-sm font-medium">
                                            Variantes adicionais
                                        </Label>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            Ex.: Material = Algodão, Acabamento = Matizado.
                                        </p>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="rounded-xl"
                                        onClick={() => append({ key: '', valor: '' })}
                                    >
                                        <Plus className="size-4" />
                                        Adicionar variante
                                    </Button>
                                </div>

                                <div className="space-y-2.5">
                                    {fields.map((item, index) => (
                                        <div
                                            key={item.id}
                                            className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
                                        >
                                            <FormField
                                                name={`variante.${index}.key`}
                                                control={form.control}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FieldInput
                                                            {...field}
                                                            value={field.value || ''}
                                                            icon={Layers}
                                                            placeholder="Nome (ex.: material)"
                                                        />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                name={`variante.${index}.valor`}
                                                control={form.control}
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FieldInput
                                                            {...field}
                                                            value={field.value || ''}
                                                            icon={Tags}
                                                            placeholder="Valor (ex.: algodão)"
                                                        />
                                                    </FormItem>
                                                )}
                                            />
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="outline"
                                                className="size-10 rounded-xl text-muted-foreground hover:text-destructive"
                                                disabled={fields.length <= 1}
                                                onClick={() => remove(index)}
                                                aria-label="Remover variante"
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <header className="mb-4">
                                <h3 className="text-sm font-semibold tracking-tight">
                                    Stock e validade
                                </h3>
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                    Os limites de alerta são calculados automaticamente a partir
                                    da quantidade inicial.
                                </p>
                            </header>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border bg-muted/25 p-4 sm:col-span-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div>
                                            <p className="text-xs font-medium">
                                                Limites calculados automaticamente
                                            </p>
                                            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                                                Com base na quantidade inicial de{' '}
                                                {newProductData?.stock ?? 0} unidade(s):
                                                stock baixo ≈ 10% e stock médio ≈ 30%.
                                            </p>
                                        </div>
                                        <span className="rounded-full border bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                            Automático
                                        </span>
                                    </div>
                                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                        <div className="rounded-lg bg-background px-3.5 py-2.5 ring-1 ring-inset ring-border/70">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Stock baixo
                                            </p>
                                            <p className="mt-1 text-sm font-semibold tabular-nums">
                                                ≤{' '}
                                                {newProductData?.slowStock ??
                                                    computeStockThresholds(
                                                        newProductData?.stock ?? 0
                                                    ).slowStock}{' '}
                                                un.
                                            </p>
                                        </div>
                                        <div className="rounded-lg bg-background px-3.5 py-2.5 ring-1 ring-inset ring-border/70">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Stock médio
                                            </p>
                                            <p className="mt-1 text-sm font-semibold tabular-nums">
                                                ≤{' '}
                                                {newProductData?.middleStock ??
                                                    computeStockThresholds(
                                                        newProductData?.stock ?? 0
                                                    ).middleStock}{' '}
                                                un.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <FormField
                                    name="expiryAt"
                                    control={form.control}
                                    render={({ field }) => (
                                        <FormItem className="sm:col-span-2">
                                            <FormLabel>Data de validade</FormLabel>
                                            <FieldInput
                                                {...field}
                                                icon={CalendarClock}
                                                type="date"
                                            />
                                            <FormDescription>
                                                Opcional — aplica-se ao lote inicial, se o produto
                                                tiver validade.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </section>
                    </div>
                </form>
            </Form>

            <ProductStepFooter
                onBack={() => setStep(1)}
                onNext={() => handleDetailsSubmit()}
                nextLabel="Rever dados"
                loading={loading}
                hint="Passo 2 de 3 · Pode voltar atrás para ajustar qualquer informação."
            />
        </>
    )
}
