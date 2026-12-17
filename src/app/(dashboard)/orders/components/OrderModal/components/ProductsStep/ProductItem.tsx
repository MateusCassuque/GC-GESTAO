'use client'

import { useMemo, useState } from 'react'
import { Check, ChevronsUpDown, Package, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn, formatCurrency } from '@/lib/utils'
import type { UseFormReturn } from 'react-hook-form'
import type { CreateOrderInputStep2 } from '@/lib/validations/order'
import type { IProduto } from '@/types'

type Lot = IProduto['lots'][number]

export interface ProductItemProps {
    form: UseFormReturn<CreateOrderInputStep2>
    index: number
    products: IProduto[]
    lockedProduct?: IProduto | null
    onProductSelect: (index: number, product: IProduto) => void
    onLotSelect: (index: number, product: IProduto, lot: Lot) => void
    onRemove: () => void
    showRemove?: boolean
}

export function formatLot(lot: Pick<Lot, 'variante'>) {
    if (!lot.variante) return 'Padrão'
    if (typeof lot.variante === 'object' && !Array.isArray(lot.variante)) {
        const values = Object.values(lot.variante as Record<string, unknown>).filter(Boolean)
        return values.length ? values.join(' / ') : 'Padrão'
    }
    return 'Padrão'
}

export function productStock(product: IProduto) {
    return (product.lots || []).reduce((acc, lot) => acc + (lot.quantity || 0), 0)
}

export function ProductItem({
    form,
    index,
    products,
    lockedProduct,
    onProductSelect,
    onLotSelect,
    onRemove,
    showRemove,
}: ProductItemProps) {
    const [productOpen, setProductOpen] = useState(false)
    const [lotOpen, setLotOpen] = useState(false)
    const [productSearch, setProductSearch] = useState('')
    const [lotSearch, setLotSearch] = useState('')

    const productId = form.watch(`items.${index}.productId`)
    const lotId = form.watch(`items.${index}.lotId`)
    const quantity = form.watch(`items.${index}.quantity`)
    const price = form.watch(`items.${index}.price`)

    const selectedProduct = useMemo(() => {
        if (lockedProduct) return lockedProduct
        return products.find(product => product.id === productId)
    }, [lockedProduct, products, productId])

    const selectedLot = useMemo(
        () => selectedProduct?.lots?.find(lot => lot.id === lotId),
        [selectedProduct, lotId]
    )

    const filteredProducts = useMemo(() => {
        const term = productSearch.trim().toLowerCase()
        if (!term) return products
        return products.filter(product =>
            product.name.toLowerCase().includes(term) ||
            product.category?.name?.toLowerCase().includes(term)
        )
    }, [products, productSearch])

    const availableLots = useMemo(() => {
        const term = lotSearch.trim().toLowerCase()
        const lots = selectedProduct?.lots || []
        if (!term) return lots
        return lots.filter(lot => formatLot(lot).toLowerCase().includes(term))
    }, [selectedProduct, lotSearch])

    const unitPrice = Number(price) || 0
    const quantityNumber = Number(quantity) || 1
    const subtotal = unitPrice * quantityNumber
    const maxQuantity = selectedLot?.quantity || selectedProduct?.stock || undefined

    return (
        <div className="rounded-2xl border bg-card p-3 shadow-[var(--shadow-card)] sm:p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    <Package className="size-3.5" />
                    Item {index + 1}
                </p>
                {showRemove ? (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg text-muted-foreground hover:text-destructive"
                        onClick={onRemove}
                        aria-label={`Remover item ${index + 1}`}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                ) : null}
            </div>

            <div className="space-y-3">
                {/* Produto */}
                {lockedProduct ? (
                    <div className="space-y-1.5">
                        <span className="block text-xs font-medium text-muted-foreground">Produto</span>
                        <div className="flex min-h-10 items-center justify-between gap-2 rounded-xl border bg-muted/30 px-3 py-2">
                            <span className="flex min-w-0 items-center gap-2 text-sm font-medium">
                                <Package className="size-4 shrink-0 text-primary" />
                                <span className="truncate">{lockedProduct.name}</span>
                            </span>
                            <span className="shrink-0 text-xs font-medium text-muted-foreground">
                                {formatCurrency(lockedProduct.price)}
                            </span>
                        </div>
                    </div>
                ) : (
                    <FormField
                        control={form.control}
                        name={`items.${index}.productId`}
                        render={({ field }) => (
                            <FormItem className="space-y-1.5">
                                <FormLabel className="text-xs font-medium text-muted-foreground">Produto</FormLabel>
                                <Popover open={productOpen} onOpenChange={setProductOpen}>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                role="combobox"
                                                aria-expanded={productOpen}
                                                className={cn(
                                                    'h-auto min-h-10 w-full justify-between rounded-xl border-border/70 bg-background px-3 py-2 text-left font-normal',
                                                    !field.value && 'text-muted-foreground'
                                                )}
                                            >
                                                <span className="truncate">
                                                    {selectedProduct
                                                        ? selectedProduct.name
                                                        : 'Seleccionar produto...'}
                                                </span>
                                                <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[min(26rem,calc(100vw-2rem))] p-0" align="start">
                                        <Command shouldFilter={false}>
                                            <CommandInput
                                                placeholder="Buscar produto..."
                                                value={productSearch}
                                                onValueChange={setProductSearch}
                                            />
                                            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                                                Nenhum produto encontrado
                                            </CommandEmpty>
                                            <CommandGroup heading="Produtos">
                                                <div className="max-h-72 overflow-y-auto">
                                                    {filteredProducts.map((product) => {
                                                        const stock = productStock(product)
                                                        const outOfStock = stock <= 0

                                                        return (
                                                            <CommandItem
                                                                key={product.id}
                                                                value={product.id}
                                                                disabled={outOfStock}
                                                                onSelect={() => {
                                                                    if (outOfStock) return
                                                                    onProductSelect(index, product)
                                                                    field.onChange(product.id)
                                                                    setProductOpen(false)
                                                                    setProductSearch('')
                                                                    setLotSearch('')
                                                                }}
                                                                className="flex items-center gap-2 px-3 py-2.5"
                                                            >
                                                                <div className="min-w-0 flex-1">
                                                                    <p className="truncate text-sm font-medium">
                                                                        {product.name}
                                                                    </p>
                                                                    <p className="mt-0.5 text-xs text-muted-foreground">
                                                                        {formatCurrency(product.price)}
                                                                        {product.category?.name ? ` · ${product.category.name}` : ''}
                                                                    </p>
                                                                </div>
                                                                <Badge
                                                                    variant={outOfStock ? 'destructive' : 'secondary'}
                                                                    className="shrink-0 text-[11px] tabular-nums"
                                                                >
                                                                    {outOfStock ? 'Sem stock' : `${stock} em stock`}
                                                                </Badge>
                                                                {product.id === field.value ? (
                                                                    <Check className="size-4 shrink-0 text-primary" />
                                                                ) : null}
                                                            </CommandItem>
                                                        )
                                                    })}
                                                </div>
                                            </CommandGroup>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-12">
                    {/* Lote / Variação */}
                    <FormField
                        control={form.control}
                        name={`items.${index}.lotId`}
                        render={({ field }) => (
                            <FormItem className="col-span-2 space-y-1.5 sm:col-span-5">
                                <FormLabel className="text-xs font-medium text-muted-foreground">
                                    Variação / Lote
                                </FormLabel>
                                <Popover open={lotOpen} onOpenChange={setLotOpen}>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                role="combobox"
                                                aria-expanded={lotOpen}
                                                disabled={!selectedProduct}
                                                className={cn(
                                                    'h-10 w-full justify-between rounded-xl border-border/70 bg-background px-3 text-left font-normal',
                                                    !field.value && 'text-muted-foreground'
                                                )}
                                            >
                                                <span className="truncate">
                                                    {selectedLot
                                                        ? `${formatLot(selectedLot)} · ${formatCurrency(selectedLot.sallerPrice ?? selectedProduct?.price ?? 0)}`
                                                        : selectedProduct
                                                            ? 'Seleccionar variação'
                                                            : 'Escolha o produto primeiro'}
                                                </span>
                                                <ChevronsUpDown className="size-4 shrink-0 opacity-50" />
                                            </Button>
                                        </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-[min(24rem,calc(100vw-2rem))] p-0" align="start">
                                        <Command shouldFilter={false}>
                                            <CommandInput
                                                placeholder="Buscar variação..."
                                                value={lotSearch}
                                                onValueChange={setLotSearch}
                                            />
                                            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">
                                                Nenhuma variação encontrada
                                            </CommandEmpty>
                                            {(selectedProduct?.lots?.length || 0) > 0 ? (
                                                <CommandGroup heading="Variações">
                                                    <div className="max-h-64 overflow-y-auto">
                                                        {availableLots.map((lot) => {
                                                            const lotPrice = lot.sallerPrice ?? selectedProduct?.price ?? 0
                                                            const noStock = lot.quantity <= 0

                                                            return (
                                                                <CommandItem
                                                                    key={lot.id}
                                                                    value={lot.id}
                                                                    disabled={noStock}
                                                                    onSelect={() => {
                                                                        if (noStock || !selectedProduct) return
                                                                        onLotSelect(index, selectedProduct, lot)
                                                                        field.onChange(lot.id)
                                                                        setLotOpen(false)
                                                                        setLotSearch('')
                                                                    }}
                                                                    className="flex items-center gap-2 px-3 py-2.5"
                                                                >
                                                                    <div className="min-w-0 flex-1">
                                                                        <p className="truncate text-sm font-medium">
                                                                            {formatLot(lot)}
                                                                        </p>
                                                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                                                            {formatCurrency(lotPrice)}
                                                                            {lot.expiryAt
                                                                                ? ` · Validade ${new Date(lot.expiryAt).toLocaleDateString('pt-PT')}`
                                                                                : ''}
                                                                        </p>
                                                                    </div>
                                                                    <Badge
                                                                        variant={noStock ? 'destructive' : 'secondary'}
                                                                        className="shrink-0 text-[11px] tabular-nums"
                                                                    >
                                                                        {noStock ? 'Sem stock' : `${lot.quantity} un.`}
                                                                    </Badge>
                                                                    {lot.id === field.value ? (
                                                                        <Check className="size-4 shrink-0 text-primary" />
                                                                    ) : null}
                                                                </CommandItem>
                                                            )
                                                        })}
                                                    </div>
                                                </CommandGroup>
                                            ) : selectedProduct ? (
                                                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                                                    Este produto não tem variações registadas.
                                                </p>
                                            ) : null}
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Quantidade */}
                    <FormField
                        control={form.control}
                        name={`items.${index}.quantity`}
                        render={({ field }) => (
                            <FormItem className="space-y-1.5 sm:col-span-2">
                                <FormLabel className="text-xs font-medium text-muted-foreground">Qtd.</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        inputMode="numeric"
                                        min={1}
                                        max={maxQuantity}
                                        disabled={!selectedLot}
                                        className="h-10 rounded-xl tabular-nums"
                                        value={field.value ?? ''}
                                        onChange={(event) => {
                                            const raw = event.target.value
                                            if (raw === '') {
                                                field.onChange('')
                                                return
                                            }
                                            const parsed = Math.floor(Number(raw))
                                            if (!Number.isFinite(parsed)) return
                                            const minClamped = Math.max(1, parsed)
                                            field.onChange(
                                                selectedLot ? Math.min(minClamped, selectedLot.quantity) : minClamped
                                            )
                                        }}
                                        onBlur={() => {
                                            if (!field.value || Number(field.value) < 1) field.onChange(1)
                                        }}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Preço unitário + Subtotal */}
                    <div className="col-span-2 grid grid-cols-2 gap-3 sm:col-span-5">
                        <div className="space-y-1.5">
                            <span className="block text-xs font-medium text-muted-foreground">Preço</span>
                            <div className="flex h-10 items-center rounded-xl border bg-muted/30 px-3 text-sm tabular-nums text-muted-foreground">
                                {formatCurrency(unitPrice)}
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <span className="block text-xs font-medium text-muted-foreground">Subtotal</span>
                            <div className="flex h-10 items-center justify-end rounded-xl border bg-primary/[0.04] px-3 text-sm font-semibold tabular-nums text-primary">
                                {formatCurrency(subtotal)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
