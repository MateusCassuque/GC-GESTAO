'use client'

import {
    ArrowLeftRight,
    Boxes,
    CalendarClock,
    CheckCircle2,
    ClipboardCheck,
    FileText,
    Layers,
    Package,
    Palette,
    Ruler,
    Shirt,
    Tag,
    Tags,
    Wallet,
} from 'lucide-react'
import { toast } from 'sonner'
import { formatCurrency, formatDateNotTime } from '@/lib/utils'
import { useStock, useStore } from '@/store'
import { useStockMovement } from '@/store/stock/useStockModal'
import { typesMove } from './StepMovementType'
import { parseVariants } from './product-utils'
import { ProductStepFooter } from './product-step-footer'

export default function StepReview() {
    const {
        typeModal: type,
        setStep,
        newProductData,
        type: typeMove,
        product,
        closeModal,
        categories,
    } = useStockMovement()
    const { loading, createProduct, updateProduct } = useStock()
    const { currentStore } = useStore()

    const isCreate = type === 'CREATE'
    const lot = product?.lots?.find(lt => lt.id === newProductData?.lotId)

    const categoryLabel =
        newProductData?.categoryName ||
        categories.find(category => category.id === newProductData?.categoryId)?.name ||
        product?.category?.name ||
        'Sem categoria'

    const movementLabel =
        typesMove.find(item => item.value === typeMove)?.label ||
        (isCreate ? 'Entrada de estoque' : '—')

    const price = newProductData?.price ?? product?.price ?? lot?.sallerPrice ?? 0
    const cost = newProductData?.cost ?? lot?.unitCost ?? 0
    const quantity = newProductData?.stock ?? 0
    const profit = price - cost
    const margin = price > 0 ? (profit / price) * 100 : 0
    const stockValue = price * quantity
    const totalCost = cost * quantity

    const marginTone =
        margin <= 14
            ? 'text-rose-600 dark:text-rose-400'
            : margin < 35
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-emerald-600 dark:text-emerald-400'

    const variants = parseVariants(newProductData?.variante).filter(variant => {
        const key = variant.split(':')[0]?.trim().toLowerCase()
        return key !== 'tipo' && key !== 'tamanho' && key !== 'cor'
    })

    const attributes = [
        newProductData?.type
            ? { icon: Shirt, label: 'Tipo', value: newProductData.type }
            : null,
        newProductData?.size
            ? { icon: Ruler, label: 'Tamanho', value: newProductData.size }
            : null,
        newProductData?.color
            ? { icon: Palette, label: 'Cor', value: newProductData.color }
            : null,
    ].filter(Boolean) as { icon: typeof Shirt; label: string; value: string }[]

    const currentStock = product?.stock ?? 0
    const delta =
        typeMove === 'ADJUSTMENT_OUT' ? -Math.abs(quantity) : Math.abs(quantity)
    const projectedStock = currentStock + delta

    const handleSubmit = async () => {
        if (!currentStore?.id) {
            toast.warning('Id da loja não fornecido, actualiza a página')
            return
        }

        if (type === 'CREATE') {
            const res = await createProduct({
                name: newProductData?.name || '',
                cost: newProductData?.cost ?? 0,
                price: newProductData?.price ?? 0,
                stock: newProductData?.stock ?? 0,
                images: [],
                storeId: currentStore.id,
                middleStock: newProductData?.middleStock ?? 2,
                slowStock: newProductData?.slowStock ?? 1,
                categoryId: newProductData?.categoryId,
                categoryName: newProductData?.categoryName,
                expiryAt: newProductData?.expiryAt,
                variante: newProductData?.variante,
                description: newProductData?.description,
                type: newProductData?.type,
                size: newProductData?.size,
                color: newProductData?.color,
            })

            if (res) closeModal()
            return
        }

        if (type === 'AJUST' && product && newProductData) {
            const res = await updateProduct(product.id, {
                stock: newProductData.stock,
                cost: newProductData.cost,
                price: newProductData.price,
                storeId: currentStore.id,
                lotId: newProductData.lotId,
                type: typeMove,
                expiryAt: newProductData.expiryAt,
                variante: newProductData.variante,
            })

            if (res) closeModal()
        }
    }

    return (
        <>
            <div className="flex-1 px-4 py-4 sm:px-6 sm:py-5">
                <div className="mb-5 flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <ClipboardCheck className="size-4" />
                    </span>
                    <div>
                        <p className="text-sm font-semibold tracking-tight">
                            {isCreate
                                ? 'Passo 3 de 3 · Revisão final'
                                : 'Passo 4 de 4 · Revisão final'}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {isCreate
                                ? 'Confirme os dados do produto. Se estiver tudo correcto, guarde para criar o produto e o lote inicial.'
                                : 'Confirme o ajuste antes de o aplicar ao stock. Esta operação fica registada no histórico.'}
                        </p>
                    </div>
                </div>

                <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
                    <div className="space-y-5">
                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="flex min-w-0 items-start gap-3">
                                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary ring-1 ring-primary/15">
                                        <Package className="size-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                            {isCreate ? 'Novo produto' : 'Ajuste de stock'}
                                        </p>
                                        <h3 className="mt-0.5 text-lg font-semibold leading-tight tracking-tight">
                                            {newProductData?.name || product?.name || 'Produto'}
                                        </h3>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            <span className="inline-flex items-center gap-1 rounded-full border bg-muted/40 px-2.5 py-1 text-[11px] text-muted-foreground">
                                                <Tags className="size-3" />
                                                {categoryLabel}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full border bg-muted/40 px-2.5 py-1 text-[11px] text-muted-foreground">
                                                <ArrowLeftRight className="size-3" />
                                                {movementLabel}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {isCreate ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="shrink-0 self-start rounded-lg px-2.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                                    >
                                        Editar detalhes
                                    </button>
                                ) : null}
                            </div>

                            {newProductData?.description ? (
                                <p className="mt-4 flex items-start gap-2 rounded-xl bg-muted/25 p-3 text-xs leading-relaxed text-muted-foreground">
                                    <FileText className="mt-0.5 size-3.5 shrink-0" />
                                    {newProductData.description}
                                </p>
                            ) : null}

                            {isCreate ? (
                                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 text-xs">
                                        <span className="text-muted-foreground">Lote inicial</span>
                                        <span className="font-medium">
                                            {quantity} un. · {formatCurrency(cost)}/un.
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 text-xs">
                                        <span className="text-muted-foreground">Alertas de stock</span>
                                        <span className="font-medium">
                                            mín. {newProductData?.slowStock ?? 1} · médio{' '}
                                            {newProductData?.middleStock ?? 2}
                                        </span>
                                    </div>
                                    {newProductData?.expiryAt ? (
                                        <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 text-xs sm:col-span-2">
                                            <span className="flex items-center gap-1.5 text-muted-foreground">
                                                <CalendarClock className="size-3.5" />
                                                Validade do lote
                                            </span>
                                            <span className="font-medium">
                                                {formatDateNotTime(newProductData.expiryAt)}
                                            </span>
                                        </div>
                                    ) : null}
                                </div>
                            ) : (
                                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 text-xs">
                                        <span className="flex items-center gap-1.5 text-muted-foreground">
                                            <Boxes className="size-3.5" />
                                            Lote
                                        </span>
                                        <span className="font-mono font-medium">
                                            #{newProductData?.lotId?.slice(0, 10) || 'novo lote'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/25 px-3 py-2.5 text-xs">
                                        <span className="text-muted-foreground">Movimento</span>
                                        <span className="font-medium">
                                            {typeMove === 'ADJUSTMENT_OUT'
                                                ? `− ${Math.abs(quantity)} un.`
                                                : `+ ${Math.abs(quantity)} un.`}
                                        </span>
                                    </div>
                                </div>
                            )}

                            {attributes.length > 0 || variants.length > 0 ? (
                                <div className="mt-4 space-y-3 border-t pt-4">
                                    {attributes.length > 0 ? (
                                        <div className="grid gap-2.5 sm:grid-cols-3">
                                            {attributes.map(attribute => {
                                                const Icon = attribute.icon
                                                return (
                                                    <div
                                                        key={attribute.label}
                                                        className="rounded-xl border bg-background px-3 py-2"
                                                    >
                                                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                            <Icon className="size-3" />
                                                            {attribute.label}
                                                        </p>
                                                        <p className="mt-1 truncate text-xs font-medium">
                                                            {attribute.value}
                                                        </p>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    ) : null}

                                    {variants.length > 0 ? (
                                        <div>
                                            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                <Layers className="size-3" />
                                                Variantes adicionais
                                            </p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {variants.map(variant => (
                                                    <span
                                                        key={variant}
                                                        className="rounded-full border bg-muted/30 px-2.5 py-1 text-[11px]"
                                                    >
                                                        {variant}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ) : null}
                                </div>
                            ) : null}
                        </section>

                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <header className="mb-3 flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-sm font-semibold tracking-tight">
                                        {isCreate ? 'Preços e stock inicial' : 'Impacto do ajuste'}
                                    </h3>
                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                        Valores calculados a partir dos dados introduzidos.
                                    </p>
                                </div>
                                {isCreate ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                                    >
                                        Editar preços
                                    </button>
                                ) : null}
                            </header>

                            <div className="grid gap-2.5 sm:grid-cols-2">
                                <div className="rounded-xl border bg-background p-3">
                                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                        <Wallet className="size-3" />
                                        Custo unitário
                                    </p>
                                    <p className="mt-1.5 text-base font-semibold tabular-nums">
                                        {formatCurrency(cost)}
                                    </p>
                                </div>
                                <div className="rounded-xl border bg-background p-3">
                                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                        <Tag className="size-3" />
                                        Preço de venda
                                    </p>
                                    <p className="mt-1.5 text-base font-semibold tabular-nums">
                                        {formatCurrency(price)}
                                    </p>
                                </div>

                                {isCreate ? (
                                    <>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Quantidade inicial
                                            </p>
                                            <p className="mt-1.5 text-base font-semibold tabular-nums">
                                                {quantity} un.
                                            </p>
                                        </div>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Valor de venda em stock
                                            </p>
                                            <p className="mt-1.5 text-base font-semibold tabular-nums">
                                                {formatCurrency(stockValue)}
                                            </p>
                                        </div>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Custo total do lote
                                            </p>
                                            <p className="mt-1.5 text-base font-semibold tabular-nums">
                                                {formatCurrency(totalCost)}
                                            </p>
                                        </div>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Lucro por unidade
                                            </p>
                                            <p
                                                className={`mt-1.5 text-base font-semibold tabular-nums ${marginTone}`}
                                            >
                                                {formatCurrency(profit)}
                                            </p>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Stock actual
                                            </p>
                                            <p className="mt-1.5 text-base font-semibold tabular-nums">
                                                {currentStock} un.
                                            </p>
                                        </div>
                                        <div className="rounded-xl border bg-background p-3">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                                Stock após ajuste
                                            </p>
                                            <p
                                                className={`mt-1.5 text-base font-semibold tabular-nums ${
                                                    projectedStock < 0
                                                        ? 'text-rose-600 dark:text-rose-400'
                                                        : ''
                                                }`}
                                            >
                                                {projectedStock} un.
                                            </p>
                                        </div>
                                    </>
                                )}
                            </div>

                            {isCreate ? (
                                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-muted/30 px-3 py-2.5">
                                    <span className="text-xs text-muted-foreground">
                                        Margem estimada
                                    </span>
                                    <span
                                        className={`text-sm font-semibold tabular-nums ${marginTone}`}
                                    >
                                        {price > 0 ? `${margin.toFixed(1)}%` : '—'}
                                    </span>
                                </div>
                            ) : null}
                        </section>
                    </div>

                    <aside className="space-y-4">
                        <section className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
                            <h3 className="text-sm font-semibold tracking-tight">
                                O que acontece ao guardar
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {(isCreate
                                    ? [
                                          `O produto é criado com ${quantity} unidade(s) em stock.`,
                                          `É registado um lote inicial com custo de ${formatCurrency(cost)} por unidade.`,
                                          'A entrada fica registada no histórico de stock do produto.',
                                          'Depois pode adicionar imagens na página do produto.',
                                      ]
                                    : [
                                          `${movementLabel}: ${Math.abs(quantity)} unidade(s) no lote #${newProductData?.lotId?.slice(0, 10) || 'novo'}.`,
                                          `O stock do produto passa de ${currentStock} para ${projectedStock} unidade(s).`,
                                          'O movimento fica registado no histórico de stock.',
                                      ]
                                ).map(item => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground"
                                    >
                                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {!isCreate ? (
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
                                >
                                    <ArrowLeftRight className="size-3.5" />
                                    Alterar movimento ou lote
                                </button>
                            ) : null}
                        </section>

                        {isCreate ? (
                            <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    <strong className="font-semibold text-foreground">
                                        Pronto para guardar.
                                    </strong>{' '}
                                    Os dados ficam disponíveis na listagem de stock e na página do
                                    produto assim que confirmar.
                                </p>
                            </div>
                        ) : null}
                    </aside>
                </div>
            </div>

            <ProductStepFooter
                loading={loading}
                onBack={() =>
                    setStep(
                        isCreate
                            ? 2
                            : Math.max(1, newProductData?.lotId ? 3 : 2)
                    )
                }
                onNext={handleSubmit}
                nextLabel={isCreate ? 'Guardar produto' : 'Confirmar ajuste'}
                nextIcon="save"
                hint={`Passo ${
                    isCreate ? '3 de 3' : '4 de 4'
                } · Confirme os dados antes de guardar.`}
            />
        </>
    )
}
