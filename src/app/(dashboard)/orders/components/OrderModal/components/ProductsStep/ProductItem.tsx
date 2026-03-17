'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Check, Trash2, Package } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Input } from '@/components/ui/input'
import { useOrderModal } from '@/store/orderModalStore'

interface props {
    form: any
    index: any
    onProductSelect: any
    onRemove: any
    showRemove?: boolean
    productOnly?: boolean
}

export const ProductItem: React.FC<props> = ({ form, index, onProductSelect, onRemove, showRemove, productOnly }) => {
    const { products } = useOrderModal()

    const [productSearch, setProductSearch] = useState('')
    const [filteredProducts, setFilteredProducts] = useState(products)

    const [open, setOpen] = useState(false)


    useEffect(() => {
        if (productSearch) {
            const filtered = products.filter(p =>
                p.name.toLowerCase().includes(productSearch.toLowerCase())
            )
            setFilteredProducts(filtered)
        } else {
            setFilteredProducts(products)
        }
    }, [productSearch, products])

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className={`flex gap-3 items-start  ${productOnly ? '' : 'border p-4'}  rounded-lg bg-card`}
        >
            <div className="flex-1 space-y-3">
                <FormField
                    control={form.control}
                    name={productOnly ? 'productId' : `items.${index}.productId`}
                    render={({ field }) => (
                        <FormItem>
                            <Popover open={open} onOpenChange={setOpen}>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            className="w-full justify-between"
                                        >
                                            {field.value
                                                ? products.find((p) => p.id === field.value)?.name
                                                : "Selecione um produto..."}
                                            <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-100 p-0">
                                    <Command>
                                        <CommandInput
                                            placeholder="Buscar produto..."
                                            value={productSearch}
                                            onValueChange={setProductSearch}
                                        />
                                        <CommandEmpty>
                                            <div className="py-6 text-center">
                                                <Package className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                                                <p className="text-sm text-muted-foreground">
                                                    Nenhum produto encontrado
                                                </p>
                                            </div>
                                        </CommandEmpty>
                                        <CommandGroup heading="Produtos">
                                            {filteredProducts.filter(e => e.stock > 0).map((product) => (
                                                <CommandItem
                                                    key={product.id}
                                                    value={product.id}
                                                    onSelect={() => {
                                                        onProductSelect(index, product.id)
                                                        setOpen(false)
                                                    }}
                                                    className="flex items-center gap-3 p-3"
                                                >
                                                    <div className="flex-1">
                                                        <p className="font-medium">{product.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {product.price?.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })} • Estoque: {product.stock}
                                                        </p>
                                                    </div>
                                                    {product.id === field.value && (
                                                        <Check className="h-4 w-4 text-primary" />
                                                    )}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </Command>
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {!productOnly ? <div className="flex gap-3">
                    <FormField
                        name={`items.${index}.quantity`}
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormLabel>Quantidade</FormLabel>
                                <FormControl>
                                    <Input
                                        type="number"
                                        min="1"
                                        {...field}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormItem className="flex-1">
                        <FormLabel>Subtotal</FormLabel>
                        <div className="h-10 px-3 py-2 rounded-md border bg-muted">
                            {(form.watch(`items.${index}.price`) * form.watch(`items.${index}.quantity`) || 0).toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}
                        </div>
                    </FormItem>
                </div> : undefined}
            </div>

            {showRemove && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="mt-8"
                    onClick={onRemove}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            )}
        </motion.div>
    )
}