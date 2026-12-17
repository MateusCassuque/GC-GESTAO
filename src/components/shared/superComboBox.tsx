"use client"

import { useState, useMemo, useEffect } from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem
} from "@/components/ui/command"

import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from "@/components/ui/popover"

import { cn, formatCurrency } from "@/lib/utils"
import { useCreateOrderModal, useOrderModal } from "@/store/orderModalStore"

type Lot = {
    id: string
    quantity: number
    sallerPrice: number
    variante?: Record<string, string>
}

type Product = {
    id: string
    name: string
    storeId: string
    middleStock: number
    slowStock: number
    stock: number
    price: number
    lots: Lot[]
}

type Props = {
    products: Product[]
    onChange?: (data: {
        productId: string
        lotId: string
        quantity: number
        price: number
        subtotal: number
        name: string
        storeId?: string
    }) => void
}

export function POSProductSelector({ products, onChange }: Props) {
    const { createOrderData } = useCreateOrderModal()
    const { mode, product: productBuy } = useOrderModal()


    const selectedItem = createOrderData?.items ? createOrderData.items[0] : undefined
    const selectedLot = selectedItem ?
        products.find((pr) => pr.id === selectedItem.productId)?.lots.find((lt) => lt.id === selectedItem.lotId)
        : undefined


    const [productOpen, setProductOpen] = useState(false)
    const [lotOpen, setLotOpen] = useState(false)

    const [product, setProduct] = useState<Product | null>(null)
    const [lot, setLot] = useState<Lot | null>(null)

    const [quantity, setQuantity] = useState(1)

    const totalStock = (p: Product) =>
        p.lots.reduce((acc, l) => acc + l.quantity, 0)

    const subtotal = useMemo(() => {
        if (!lot) return selectedItem ? selectedItem.quantity * selectedItem.price : 0
        return selectedItem ? selectedItem.quantity * selectedItem.price : quantity * lot.sallerPrice
    }, [quantity, lot, selectedItem])

    function handleQuantity(value: number) {
        if (!lot) return

        const max = lot.quantity
        const q = Math.min(Math.max(1, value), max)

        setQuantity(q)

        if (product && lot) {
            onChange?.({
                productId: product.id,
                lotId: lot.id,
                quantity: q,
                price: lot.sallerPrice,
                subtotal: q * lot.sallerPrice,
                name: product.name,
                storeId: product.storeId
            })
        }
    }

    useEffect(() => {
        if (mode === 'buy' && productBuy) {
            setProduct(productBuy)
        }
    }, [mode, productBuy])

    return (
        <div className="space-y-4">

            {/* PRODUCT */}

            <Popover open={productOpen} onOpenChange={setProductOpen}>
                <PopoverTrigger asChild>

                    <Button
                        variant="outline"
                        role="combobox"
                        className="w-full justify-between"
                    >
                        {product
                            ? `${product.name} • Stock ${totalStock(product)}`
                            : selectedItem ? `${selectedItem.name} • Stock ${selectedItem.quantity}`
                                : "Selecionar produto"}

                        <ChevronsUpDown className="h-4 w-4 opacity-50" />
                    </Button>

                </PopoverTrigger>

                <PopoverContent className="p-0">

                    <Command>

                        <CommandInput placeholder="Buscar produto..." />

                        <CommandEmpty>Nenhum produto</CommandEmpty>

                        <CommandGroup>

                            {products.map((p) => {

                                const stock = totalStock(p)

                                return (
                                    <CommandItem
                                        key={p.id}
                                        value={p.name}
                                        onSelect={() => {
                                            setProduct(p)
                                            setLot(null)
                                            setQuantity(1)
                                            setProductOpen(false)
                                        }}
                                    >

                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                product?.id === p.id
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            )}
                                        />

                                        <div className="flex justify-between w-full">

                                            <span>{p.name}</span>

                                            <Badge variant={stock <= p.slowStock ? 'destructive'
                                                : stock <= p?.middleStock ? 'outline' : 'secondary'}>
                                                {stock}
                                            </Badge>

                                        </div>

                                    </CommandItem>
                                )
                            })}

                        </CommandGroup>

                    </Command>

                </PopoverContent>
            </Popover>

            {/* LOT */}

            {(product || selectedItem) && (

                <Popover open={lotOpen} onOpenChange={setLotOpen}>

                    <PopoverTrigger asChild>

                        <Button
                            variant="outline"
                            role="combobox"
                            className="w-full justify-between"
                        >

                            {lot
                                ? formatLot(lot)
                                : selectedLot ? formatLot(selectedLot)
                                    : "Selecionar variação"}

                            <ChevronsUpDown className="h-4 w-4 opacity-50" />

                        </Button>

                    </PopoverTrigger>

                    <PopoverContent className="p-0">

                        <Command>

                            <CommandInput placeholder="Buscar variação..." />

                            <CommandEmpty>Nenhuma variação</CommandEmpty>

                            {product && <CommandGroup>

                                {product.lots.map((l) => (

                                    <CommandItem
                                        key={l.id}
                                        value={l.id}
                                        onSelect={() => {
                                            setLot(l)
                                            setQuantity(1)
                                            setLotOpen(false)
                                            onChange?.({
                                                productId: product.id,
                                                lotId: l.id,
                                                quantity: 1,
                                                price: l.sallerPrice || product.price,
                                                subtotal: (l.sallerPrice || product.price) * 1,
                                                name: product.name,
                                                storeId: product.storeId,
                                            })
                                        }}
                                    >

                                        <Check
                                            className={cn(
                                                "mr-2 h-4 w-4",
                                                lot?.id === l.id
                                                    ? "opacity-100"
                                                    : "opacity-0"
                                            )}
                                        />

                                        <div className="flex justify-between items-center w-full">

                                            <div className="flex flex-col">

                                                <span>{formatLot(l)}</span>

                                                <span className="text-xs text-muted-foreground">
                                                    Preço {formatCurrency(l.sallerPrice)}
                                                </span>

                                            </div>

                                            <div className="">
                                                <Badge className="text-xs" variant={l.quantity <= product.slowStock ? 'destructive'
                                                    : l.quantity <= product.middleStock ? 'outline' : 'default'}>
                                                    {l.quantity}
                                                </Badge>
                                            </div>


                                        </div>

                                    </CommandItem>

                                ))}

                            </CommandGroup>
                            }
                        </Command>

                    </PopoverContent>

                </Popover>

            )}

            {/* QUANTITY */}

            {lot && (

                <div className="grid grid-cols-2 gap-4">

                    <div className="space-y-1">

                        <span className="text-sm text-muted-foreground">
                            Quantidade
                        </span>

                        <Input
                            type="number"
                            value={quantity}
                            min={1}
                            max={lot.quantity}
                            onChange={(e) =>
                                handleQuantity(Number(e.target.value))
                            }
                        />

                    </div>

                    <div className="space-y-1">

                        <span className="text-sm text-muted-foreground">
                            Subtotal
                        </span>

                        <Input
                            value={formatCurrency(subtotal)}
                            readOnly
                            className="border-none shadow-md"
                        />

                    </div>

                </div>

            )}

        </div>
    )
}

function formatLot(lot: Lot) {
    if (!lot.variante) return "Sem variação"
    return Object.values(lot.variante).join(" / ")
}