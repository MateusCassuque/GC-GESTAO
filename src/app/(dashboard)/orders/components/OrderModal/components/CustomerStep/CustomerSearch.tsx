'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, MapPin, Phone, Search, UserPlus, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useForm } from 'react-hook-form'
import { ModalFooter } from '../ModalFooter'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
    customerId: z.string().min(3, 'Selecione ou crie um cliente'),
})

type schemaType = z.infer<typeof schema>

export function CustomerSearch({ onShowNewCustomer }: {
    onShowNewCustomer: (value: boolean) => void
}) {
    const [open, setOpen] = useState(false)
    const { customers, setStep, isOpen, mode, editingOrder, closeModal, setDirection, isLoading } = useOrderModal()
    const { setOrderData, createOrderData } = useCreateOrderModal()
    const [customerSearch, setCustomerSearch] = useState('')

    const initialCustomerId =
        mode === 'edit' && editingOrder?.customer?.id
            ? editingOrder.customer.id
            : createOrderData?.customerId || ''

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            customerId: initialCustomerId,
        },
    })

    const nextSubmit = form.handleSubmit((data: schemaType) => {
        setOrderData({ customerId: data.customerId, customer: undefined })
        setStep(2)
        setDirection(1)
    })

    // Mantém o valor seleccionado sincronizado ao abrir/voltar ao passo
    useEffect(() => {
        if (!isOpen) return
        form.reset({
            customerId:
                mode === 'edit' && editingOrder?.customer?.id
                    ? editingOrder.customer.id
                    : createOrderData?.customerId || '',
        })
    }, [isOpen, mode, editingOrder, createOrderData?.customerId, form])

    const filteredCustomers = useMemo(() => {
        const term = customerSearch.trim().toLowerCase()
        if (!term) return customers

        return customers.filter(customer => {
            const phone = customer.user?.telefone?.toLowerCase() || ''
            const address = customer.user?.address?.toLowerCase() || ''
            return (
                customer.name.toLowerCase().includes(term) ||
                phone.includes(term) ||
                address.includes(term)
            )
        })
    }, [customerSearch, customers])

    const startNewCustomer = () => {
        setOpen(false)
        setOrderData({ customerId: '', customer: undefined })
        onShowNewCustomer(true)
    }

    return (
        <div className="space-y-4">
            <div className="space-y-4 rounded-2xl border bg-card/60 p-4 sm:p-5">
                <Form {...form}>
                    <form onSubmit={nextSubmit} className="space-y-2">
                        <FormField
                            control={form.control}
                            name="customerId"
                            render={({ field }) => {
                                const selectedCustomer = customers.find((c) => c.id === field.value)

                                return (
                                    <FormItem className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <FormLabel className="text-sm font-medium">Seleccionar cliente</FormLabel>
                                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                                <Users className="size-3.5" />
                                                {customers.length} {customers.length === 1 ? 'cliente' : 'clientes'}
                                            </span>
                                        </div>
                                        <Popover open={open} onOpenChange={setOpen}>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        role="combobox"
                                                        aria-expanded={open}
                                                        className={cn(
                                                            'h-auto min-h-11 w-full justify-between rounded-xl border-border/70 bg-background px-3.5 py-2.5 text-left font-normal',
                                                            !field.value && 'text-muted-foreground'
                                                        )}
                                                    >
                                                        <span className="flex min-w-0 items-center gap-2">
                                                            <Search className="size-4 shrink-0 text-muted-foreground" />
                                                            <span className="truncate">
                                                                {selectedCustomer
                                                                    ? selectedCustomer.name
                                                                    : field.value &&
                                                                        editingOrder?.customer?.id === field.value
                                                                        ? editingOrder.customer.name
                                                                        : field.value
                                                                            ? 'Cliente seleccionado'
                                                                            : 'Buscar cliente por nome ou telefone...'}
                                                            </span>
                                                        </span>
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-[min(28rem,calc(100vw-2rem))] p-0" align="start">
                                                <Command shouldFilter={false}>
                                                    <CommandInput
                                                        placeholder="Digite nome, telefone ou endereço..."
                                                        value={customerSearch}
                                                        onValueChange={setCustomerSearch}
                                                    />
                                                    {filteredCustomers.length === 0 ? (
                                                        <CommandEmpty className="py-6 text-center">
                                                            <div className="space-y-3 px-4">
                                                                <UserPlus className="mx-auto size-8 text-muted-foreground" />
                                                                <div className="space-y-0.5">
                                                                    <p className="text-sm font-medium">
                                                                        Nenhum cliente encontrado
                                                                    </p>
                                                                    <p className="text-xs text-muted-foreground">
                                                                        {isLoading
                                                                            ? 'A carregar clientes...'
                                                                            : 'Tente outro termo ou registe um novo cliente.'}
                                                                    </p>
                                                                </div>
                                                                <Button
                                                                    type="button"
                                                                    variant="outline"
                                                                    size="sm"
                                                                    className="rounded-lg"
                                                                    onClick={startNewCustomer}
                                                                >
                                                                    <UserPlus className="size-4" />
                                                                    Registar novo cliente
                                                                </Button>
                                                            </div>
                                                        </CommandEmpty>
                                                    ) : null}
                                                    {filteredCustomers.length > 0 && (
                                                        <CommandGroup heading="Clientes">
                                                            <div className="max-h-72 overflow-y-auto">
                                                                {filteredCustomers.map((customer) => (
                                                                    <CommandItem
                                                                        key={customer.id}
                                                                        value={customer.id}
                                                                        onSelect={() => {
                                                                            field.onChange(customer.id)
                                                                            setOpen(false)
                                                                        }}
                                                                        className="flex items-center gap-3 px-3 py-2.5"
                                                                    >
                                                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-semibold text-muted-foreground">
                                                                            {customer.name.slice(0, 1).toUpperCase()}
                                                                        </div>
                                                                        <div className="min-w-0 flex-1">
                                                                            <p className="truncate text-sm font-medium">
                                                                                {customer.name}
                                                                            </p>
                                                                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                                                                                {customer.user?.telefone ? (
                                                                                    <span className="inline-flex items-center gap-1">
                                                                                        <Phone className="size-3" />
                                                                                        {customer.user.telefone}
                                                                                    </span>
                                                                                ) : null}
                                                                                {customer.user?.address ? (
                                                                                    <span className="inline-flex items-center gap-1 truncate">
                                                                                        <MapPin className="size-3 shrink-0" />
                                                                                        <span className="truncate">{customer.user.address}</span>
                                                                                    </span>
                                                                                ) : null}
                                                                            </div>
                                                                        </div>
                                                                        {customer.id === field.value && (
                                                                            <Check className="size-4 shrink-0 text-primary" />
                                                                        )}
                                                                    </CommandItem>
                                                                ))}
                                                            </div>
                                                        </CommandGroup>
                                                    )}
                                                </Command>
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )
                            }}
                        />
                    </form>
                </Form>
            </div>

            <Button
                type="button"
                variant="outline"
                className="h-11 w-full justify-center rounded-xl border-dashed"
                onClick={startNewCustomer}
            >
                <UserPlus className="size-4" />
                Registar novo cliente
            </Button>

            <ModalFooter
                loading={false}
                onCancel={closeModal}
                onPrev={() => { }}
                onNext={() => { nextSubmit() }}
            />
        </div>
    )
}
