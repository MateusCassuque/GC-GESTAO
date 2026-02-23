'use client'

import { useEffect, useState } from 'react'
import { Check, Phone, MapPin, Search, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useStore } from '@/store'
import { useForm } from 'react-hook-form'
import { ModalFooter } from '../ModalFooter'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
    customerId: z.string().min(3, 'Selecione ou crie um cliente')
})

type schemaType = z.infer<typeof schema>

export function CustomerSearch({ onShowNewCustomer, }: {
    onShowNewCustomer: (value: boolean) => void
}) {
    const [open, setOpen] = useState(false)
    const { customers, setStep, isOpen, mode, editingOrder, closeModal, setDirection } = useOrderModal()
    const { setOrderData, createOrderData } = useCreateOrderModal()
    const { currentStore } = useStore()
    const [filteredCustomers, setFilteredCustomers] = useState(customers)
    const [customerSearch, setCustomerSearch] = useState('')
    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            customerId: createOrderData?.customerId || ''
        }
    })

    const nextSubmit = form.handleSubmit((data: schemaType) => {
        setOrderData({ customerId: data.customerId })
        setStep(2)
        setDirection(1)
    })

    // Filtros
    useEffect(() => {
        if (customerSearch) {
            const filtered = customers.filter(c =>
                c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                c.telefone?.includes(customerSearch)
            )
            setFilteredCustomers(filtered)
        } else {
            setFilteredCustomers(customers)
        }
    }, [customerSearch, customers])

    // Reset ao abrir
    useEffect(() => {
        if (isOpen) {
            if (mode === 'edit' && editingOrder) {
                form.reset({
                    customerId: editingOrder.customer.id,
                })
            } else {
                form.reset({
                    customerId: '',
                })
            }
        }
    }, [isOpen, mode, editingOrder, form])


    return (
        <div className="space-y-4">
            <Form {...form}>
                <form onSubmit={nextSubmit}>
                    <FormField
                        control={form.control}
                        name="customerId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Selecionar Cliente</FormLabel>
                                <Popover open={open} onOpenChange={setOpen}>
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
                                                    ? customers.find((c) => c.id === field.value)?.name
                                                    : createOrderData?.customerId ?
                                                        (<>
                                                            {form.setValue('customerId', createOrderData.customerId)}
                                                            {customers.find((c) => c.id === createOrderData.customerId)?.name}
                                                        </>)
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
                                                        onClick={() => {
                                                            onShowNewCustomer(true)
                                                            setOpen(false)
                                                            setOrderData({ customerId: '' })
                                                        }}
                                                    >
                                                        <UserPlus className="mr-2 h-4 w-4" />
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
                                                                setOpen(false)
                                                            }}
                                                            className="flex items-center gap-3 p-3"
                                                        >
                                                            <div className="flex-1">
                                                                <p className="font-medium">{customer.name}</p>
                                                                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                                                    <Phone className="h-3 w-3" />
                                                                    {customer.telefone}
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

                </form>
            </Form>
            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => { onShowNewCustomer(true); setOrderData({ customerId: '' }) }}
            >
                <UserPlus className="mr-2 h-4 w-4" />
                Cadastrar Novo Cliente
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