'use client'

import { useEffect, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, } from '@/components/ui/dialog'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger, } from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Plus, Trash2, Search, User, Package, Phone, MapPin, Receipt, Check, X, UserPlus, Loader2 } from 'lucide-react'
import { createOrderSchema, CreateOrderInput } from '@/lib/validations/order'
import { cn } from '@/lib/utils'
import { useOrderStore } from '@/store/FackorderStore'
import { useOrder } from '@/hooks/useOrders'
import { useStore } from '@/store'
import { toast } from 'sonner'

const statusConfig = {
    PENDENTE: { label: 'Pendente', color: 'bg-yellow-500' },
    CONFIRMADA: { label: 'Confirmada', color: 'bg-blue-500' },
    EM_PREPARACAO: { label: 'Em Preparação', color: 'bg-purple-500' },
    PRONTA: { label: 'Pronta', color: 'bg-green-500' },
    EM_ENTREGA: { label: 'Em Entrega', color: 'bg-orange-500' },
    ENTREGUE: { label: 'Entregue', color: 'bg-emerald-500' },
    CANCELADA: { label: 'Cancelada', color: 'bg-red-500' },
}

const stepVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 300 : -300,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction < 0 ? 300 : -300,
        opacity: 0,
    }),
}

export function EnhancedOrderModal() {
    const { isCreateModalOpen, setIsCreateModalOpen, editingOrder } = useOrderStore()
    const { customers, products, loading, loadCustomers, loadProducts, createOrder } = useOrder()
    const { currentStore } = useStore()

    const [step, setStep] = useState(1)
    const [direction, setDirection] = useState(0)
    const [showNewCustomer, setShowNewCustomer] = useState(false)
    const [customerSearch, setCustomerSearch] = useState('')
    const [productSearch, setProductSearch] = useState('')
    const [filteredCustomers, setFilteredCustomers] = useState(customers)
    const [filteredProducts, setFilteredProducts] = useState(products)

    const form = useForm<CreateOrderInput>({
        resolver: zodResolver(createOrderSchema),
        defaultValues: {
            customerId: '',
            status: 'PENDENTE',
            items: [{ productId: '', quantity: 1, price: 0 }],
        },
    })

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: 'items',
    })

    const watchedItems = form.watch('items')
    const total = watchedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)

    // Filtra clientes baseado na busca
    useEffect(() => {
        if (customerSearch) {
            const filtered = customers.filter(c =>
                c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                c.fone?.includes(customerSearch)
            )
            setFilteredCustomers(filtered)
        } else {
            setFilteredCustomers(customers)
        }
    }, [customerSearch, customers])

    // Filtra produtos baseado na busca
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

    useEffect(() => {
        if (isCreateModalOpen) {
            setStep(1)
            setDirection(0)
            setShowNewCustomer(false)
            form.reset({
                customerId: '',
                status: 'PENDENTE',
                items: [{ productId: '', quantity: 1, price: 0 }],
            })
        }
    }, [isCreateModalOpen, form])

    useEffect(() => {
        if (editingOrder) {
            form.reset({
                customerId: editingOrder.customerId,
                status: editingOrder.status,
                items: editingOrder.items.map((item: any) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: item.price,
                    name: item.product?.name,
                })),
            })
        }
    }, [editingOrder, form])

    // get customers and products
    useEffect(() => {
        if (currentStore?.id) {
            loadCustomers(currentStore.id)
            loadProducts(currentStore.id)
        }
    }, [currentStore?.id])

    const nextStep = () => {
        if (step === 1) {
            if (!form.getValues('customerId') && !form.getValues('newCustomer')) {
                form.setError('customerId', { message: 'Selecione ou crie um cliente' })
                return
            }
        }

        if (step === 2) {
            const items = form.getValues('items')
            if (items.length === 0 || items.some(item => !item.productId)) {
                form.setError('items', { message: 'Adicione pelo menos um produto válido' })
                return
            }
        }

        setDirection(1)
        setStep(step + 1)
    }

    const prevStep = () => {
        setDirection(-1)
        setStep(step - 1)
    }

    const onSubmit = async (data: CreateOrderInput) => {
        if (step <= 2) {
            nextStep()
            return
        }

        if (editingOrder) {
            // await updateOrder(editingOrder.id, data)
        } else {
            const response = await createOrder({
                storeId: currentStore?.id || '',
                ...data
            })
            setStep(1)
            if (response.success) {
                toast.success(response.message)
                return
            }
            toast.error(response.error)
        }
    }

    const handleProductSelect = (index: number, productId: string) => {
        const product = products.find(p => p.id === productId)
        if (product) {
            form.setValue(`items.${index}.productId`, productId)
            form.setValue(`items.${index}.price`, product.price)
            form.setValue(`items.${index}.name`, product.name)
        }
    }

    return (
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogContent className="sm:max-w-3xl p-0 gap-0 overflow-hidden">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-2xl">
                        {editingOrder ? 'Editar Pedido' : 'Novo Pedido'}
                    </DialogTitle>
                    <DialogDescription>
                        Preencha as informações abaixo para {editingOrder ? 'atualizar o' : 'criar um novo'} pedido
                    </DialogDescription>
                </DialogHeader>

                <div className="px-6 pt-4">
                    <div className="flex items-center justify-between">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex items-center flex-1">
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                                    step > s
                                        ? "bg-primary text-primary-foreground"
                                        : step === s
                                            ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                                            : "bg-muted text-muted-foreground"
                                )}>
                                    {step > s ? <Check className="h-4 w-4" /> : s}
                                </div>
                                {s < 3 && (
                                    <div className={cn(
                                        "flex-1 h-1 mx-2 rounded",
                                        step > s ? "bg-primary" : "bg-muted"
                                    )} />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>Cliente</span>
                        <span>Produtos</span>
                        <span>Revisão</span>
                    </div>
                </div>

                <Separator className="mt-4" />

                <ScrollArea className="max-h-[60vh]">
                    <div className="p-6">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <AnimatePresence mode="wait" custom={direction}>
                                    <motion.div
                                        key={step}
                                        custom={direction}
                                        variants={stepVariants}
                                        initial="enter"
                                        animate="center"
                                        exit="exit"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    >
                                        {step === 1 && (
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 text-lg font-medium">
                                                    <User className="h-5 w-5" />
                                                    <h3>Informações do Cliente</h3>
                                                </div>

                                                {!showNewCustomer ? (
                                                    <div className="space-y-4">
                                                        <FormField
                                                            control={form.control}
                                                            name="customerId"
                                                            render={({ field }) => (
                                                                <FormItem>
                                                                    <FormLabel>Selecionar Cliente</FormLabel>
                                                                    <Popover>
                                                                        <PopoverTrigger asChild>
                                                                            <FormControl>
                                                                                <Button
                                                                                    variant="outline"
                                                                                    role="combobox"
                                                                                    className={cn(
                                                                                        "w-full justify-between h-auto py-3",
                                                                                        !field.value && "text-muted-foreground"
                                                                                    )}
                                                                                >
                                                                                    {field.value
                                                                                        ? filteredCustomers.find((c) => c.id === field.value)?.name
                                                                                        : "Buscar cliente..."}
                                                                                    <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                                                </Button>
                                                                            </FormControl>
                                                                        </PopoverTrigger>
                                                                        <PopoverContent className="w-100 p-0">
                                                                            <Command>
                                                                                <CommandInput
                                                                                    placeholder="Digite nome ou telefone..."
                                                                                    value={customerSearch}
                                                                                    onValueChange={setCustomerSearch}
                                                                                />
                                                                                <CommandEmpty className="py-6 text-center">
                                                                                    <div className="space-y-3">
                                                                                        <UserPlus className="h-10 w-10 mx-auto text-muted-foreground" />
                                                                                        <p className="text-sm text-muted-foreground">
                                                                                            Nenhum cliente encontrado
                                                                                        </p>
                                                                                        <Button
                                                                                            type="button"
                                                                                            variant="outline"
                                                                                            size="sm"
                                                                                            onClick={() => setShowNewCustomer(true)}
                                                                                        >
                                                                                            <Plus className="mr-2 h-4 w-4" />
                                                                                            Cadastrar novo cliente
                                                                                        </Button>
                                                                                    </div>
                                                                                </CommandEmpty>
                                                                                {filteredCustomers.length > 0 && (
                                                                                    <CommandGroup heading="Clientes">
                                                                                        {filteredCustomers.map((customer) => (
                                                                                            <CommandItem
                                                                                                key={customer.id}
                                                                                                value={customer.id}
                                                                                                onSelect={() => {
                                                                                                    field.onChange(customer.id)
                                                                                                }}
                                                                                                className="flex items-center gap-3 p-3"
                                                                                            >
                                                                                                <div className="flex-1">
                                                                                                    <p className="font-medium">{customer.name}</p>
                                                                                                    <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                                                                                        <Phone className="h-3 w-3" />
                                                                                                        {customer.fone}
                                                                                                        {customer.address && (
                                                                                                            <>
                                                                                                                <span>•</span>
                                                                                                                <MapPin className="h-3 w-3" />
                                                                                                                {customer.address}
                                                                                                            </>
                                                                                                        )}
                                                                                                    </p>
                                                                                                </div>
                                                                                                {customer.id === field.value && (
                                                                                                    <Check className="h-4 w-4 text-primary" />
                                                                                                )}
                                                                                            </CommandItem>
                                                                                        ))}
                                                                                    </CommandGroup>
                                                                                )}
                                                                            </Command>
                                                                        </PopoverContent>
                                                                    </Popover>
                                                                    <FormMessage />
                                                                </FormItem>
                                                            )}
                                                        />

                                                        <div className="relative">
                                                            <div className="absolute inset-0 flex items-center">
                                                                <Separator className="w-full" />
                                                            </div>
                                                            <div className="relative flex justify-center text-xs uppercase">
                                                                <span className="bg-background px-2 text-muted-foreground">
                                                                    ou
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            className="w-full"
                                                            onClick={() => setShowNewCustomer(true)}
                                                        >
                                                            <UserPlus className="mr-2 h-4 w-4" />
                                                            Cadastrar Novo Cliente
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="space-y-4 border rounded-lg p-4 bg-muted/50"
                                                    >
                                                        <div className="flex justify-between items-center">
                                                            <h4 className="font-medium flex items-center gap-2">
                                                                <UserPlus className="h-4 w-4" />
                                                                Novo Cliente
                                                            </h4>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="sm"
                                                                onClick={() => setShowNewCustomer(false)}
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Button>
                                                        </div>

                                                        <FormField
                                                            control={form.control}
                                                            name="newCustomer.name"
                                                            render={({ field }) => (
                                                                <FormItem>
                                                                    <FormLabel>Nome</FormLabel>
                                                                    <FormControl>
                                                                        <Input placeholder="Digite o nome completo" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage />
                                                                </FormItem>
                                                            )}
                                                        />

                                                        <FormField
                                                            control={form.control}
                                                            name="newCustomer.phone"
                                                            render={({ field }) => (
                                                                <FormItem>
                                                                    <FormLabel>Telefone</FormLabel>
                                                                    <FormControl>
                                                                        <Input placeholder="(00) 00000-0000" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage />
                                                                </FormItem>
                                                            )}
                                                        />

                                                        <FormField
                                                            control={form.control}
                                                            name="newCustomer.address"
                                                            render={({ field }) => (
                                                                <FormItem>
                                                                    <FormLabel>Endereço</FormLabel>
                                                                    <FormControl>
                                                                        <Input placeholder="Rua, número, bairro" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage />
                                                                </FormItem>
                                                            )}
                                                        />
                                                    </motion.div>
                                                )}
                                            </div>
                                        )}

                                        {step === 2 && (
                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2 text-lg font-medium">
                                                        <Package className="h-5 w-5" />
                                                        <h3>Itens do Pedido</h3>
                                                    </div>
                                                    <Badge variant="outline" className="text-sm">
                                                        {fields.length} {fields.length === 1 ? 'item' : 'itens'}
                                                    </Badge>
                                                </div>

                                                <div className="space-y-4">
                                                    <AnimatePresence>
                                                        {fields.map((field, index) => (
                                                            <motion.div
                                                                key={field.id}
                                                                initial={{ opacity: 0, x: -20 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                exit={{ opacity: 0, x: 20 }}
                                                                className="flex gap-3 items-start p-4 border rounded-lg bg-card"
                                                            >
                                                                <div className="flex-1 space-y-3">
                                                                    <FormField
                                                                        control={form.control}
                                                                        name={`items.${index}.productId`}
                                                                        render={({ field }) => (
                                                                            <FormItem>
                                                                                <Popover>
                                                                                    <PopoverTrigger asChild>
                                                                                        <FormControl>
                                                                                            <Button
                                                                                                variant="outline"
                                                                                                role="combobox"
                                                                                                className="w-full justify-between"
                                                                                            >
                                                                                                {field.value
                                                                                                    ? filteredProducts.find((p) => p.id === field.value)?.name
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
                                                                                                {filteredProducts.map((product) => (
                                                                                                    <CommandItem
                                                                                                        key={product.id}
                                                                                                        value={product.id}
                                                                                                        onSelect={() => handleProductSelect(index, product.id)}
                                                                                                        className="flex items-center gap-3 p-3"
                                                                                                    >
                                                                                                        <div className="flex-1">
                                                                                                            <p className="font-medium">{product.name}</p>
                                                                                                            <p className="text-sm text-muted-foreground">
                                                                                                                {product.price.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })} • Estoque: {product.stock}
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

                                                                    <div className="flex gap-3">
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
                                                                    </div>
                                                                </div>

                                                                {fields.length > 1 && (
                                                                    <Button
                                                                        type="button"
                                                                        variant="ghost"
                                                                        size="icon"
                                                                        className="mt-8"
                                                                        onClick={() => remove(index)}
                                                                    >
                                                                        <Trash2 className="h-4 w-4" />
                                                                    </Button>
                                                                )}
                                                            </motion.div>
                                                        ))}
                                                    </AnimatePresence>

                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        className="w-full"
                                                        onClick={() => append({ productId: '', quantity: 1, price: 0, name: '' })}
                                                    >
                                                        <Plus className="mr-2 h-4 w-4" />
                                                        Adicionar Produto
                                                    </Button>
                                                </div>
                                            </div>
                                        )}

                                        {step === 3 && (
                                            <div className="space-y-6">
                                                <div className="flex items-center gap-2 text-lg font-medium">
                                                    <Receipt className="h-5 w-5" />
                                                    <h3>Revisar Pedido</h3>
                                                </div>

                                                <div className="space-y-4">
                                                    <div className="border rounded-lg p-4">
                                                        <h4 className="font-medium mb-3 flex items-center gap-2">
                                                            <User className="h-4 w-4" />
                                                            Cliente
                                                        </h4>
                                                        {form.getValues('newCustomer') ? (
                                                            <div className="space-y-1 text-sm">
                                                                <p><span className="text-muted-foreground">Nome:</span> {form.getValues('newCustomer')?.name}</p>
                                                                <p><span className="text-muted-foreground">Telefone:</span> {form.getValues('newCustomer')?.phone}</p>
                                                                <p><span className="text-muted-foreground">Endereço:</span> {form.getValues('newCustomer')?.address}</p>
                                                            </div>
                                                        ) : (
                                                            <p className="text-sm">
                                                                {customers.find(c => c.id === form.getValues('customerId'))?.name}
                                                            </p>
                                                        )}
                                                    </div>

                                                    <div className="border rounded-lg p-4">
                                                        <h4 className="font-medium mb-3 flex items-center gap-2">
                                                            <Package className="h-4 w-4" />
                                                            Itens
                                                        </h4>
                                                        <div className="space-y-2">
                                                            {form.getValues('items').map((item, index) => (
                                                                <div key={index} className="flex justify-between text-sm">
                                                                    <span>
                                                                        {item.quantity}x {item.name || products.find(p => p.id === item.productId)?.name}
                                                                    </span>
                                                                    <span> {(item.price * item.quantity).toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}</span>
                                                                </div>
                                                            ))}
                                                            <Separator className="my-2" />
                                                            <div className="flex justify-between font-medium">
                                                                <span>Total</span>
                                                                <span> {total.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}</span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <FormField
                                                        name="status"
                                                        control={form.control}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Status do Pedido</FormLabel>
                                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                                    <FormControl>
                                                                        <SelectTrigger>
                                                                            <SelectValue placeholder="Selecione o status" />
                                                                        </SelectTrigger>
                                                                    </FormControl>
                                                                    <SelectContent>
                                                                        {Object.entries(statusConfig).map(([key, config]) => (
                                                                            <SelectItem key={key} value={key}>
                                                                                <div className="flex items-center gap-2">
                                                                                    <div className={`w-2 h-2 rounded-full ${config.color}`} />
                                                                                    {config.label}
                                                                                </div>
                                                                            </SelectItem>
                                                                        ))}
                                                                    </SelectContent>
                                                                </Select>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </form>
                        </Form>
                    </div>
                </ScrollArea>

                <div className="p-6 border-t bg-muted/10">
                    <div className="flex justify-between gap-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => step > 1 ? prevStep() : setIsCreateModalOpen(false)}
                        >
                            {step > 1 ? 'Voltar' : 'Cancelar'}
                        </Button>

                        <Button
                            type="button"
                            onClick={step < 3 ? (e) => {
                                e.preventDefault()
                                // alert(step)
                                // setShowNewCustomer(true)
                                setStep(step + 1)
                            } : form.handleSubmit(onSubmit)}
                            disabled={loading}
                            className="min-w-30"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Salvando...
                                </>
                            ) : step === 3 ? (
                                editingOrder ? 'Atualizar' : 'Criar Pedido'
                            ) : (
                                'Continuar'
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}