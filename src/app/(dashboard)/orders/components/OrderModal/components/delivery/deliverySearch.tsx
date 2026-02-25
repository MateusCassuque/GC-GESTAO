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
import z from 'zod'

const schema = z.object({
    deliveryId: z.string().min(3, 'Selecione ou crie um Entregador')
})

type schemaType = z.infer<typeof schema>

export function DeliverySearch({ form }: {
    form: any
}) {
    const [open, setOpen] = useState(false)
    const { deliveryMans, isOpen, mode, editingOrder, loadDeliverys } = useOrderModal()
    const { setOrderData, createOrderData } = useCreateOrderModal()
    const { currentStore } = useStore()
    const [filteredCustomers, setFilteredCustomers] = useState(deliveryMans)
    const [deliverManSearch, setDeliveryManSearch] = useState('')

    // Filtros
    useEffect(() => {
        if (deliverManSearch) {
            const filtered = deliveryMans.filter(c =>
                c.name.toLowerCase().includes(deliverManSearch.toLowerCase()) ||
                c.user?.telefone?.includes(deliverManSearch)
            )
            setFilteredCustomers(filtered)
        } else {
            setFilteredCustomers(deliveryMans)
        }
    }, [deliverManSearch, deliveryMans])

    // Get deliverMans
    useEffect(() => {
        if (currentStore?.id) {
            loadDeliverys(currentStore.id)
        }
    }, [currentStore?.id])


    return (
        <div className="space-y-4">
            <FormField
                control={form.control}
                name="deliveryId"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Selecionar Entregador</FormLabel>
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
                                            ? deliveryMans.find((c) => c.id === field.value)?.name
                                            : createOrderData?.deliveryId ?
                                                (<>
                                                    {form.setValue('deliveryId', createOrderData.deliveryId)}
                                                    {deliveryMans.find((c) => c.id === createOrderData.deliveryId)?.name}
                                                </>)
                                                : "Buscar Entregador..."}
                                        <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-100 p-0">
                                <Command>
                                    <CommandInput
                                        placeholder="Digite nome ou telefone..."
                                        value={deliverManSearch}
                                        onValueChange={setDeliveryManSearch}
                                    />
                                    <CommandEmpty className="py-6 text-center">
                                        <div className="space-y-3">
                                            <UserPlus className="h-10 w-10 mx-auto text-muted-foreground" />
                                            <p className="text-sm text-muted-foreground">
                                                Nenhum Entregador encontrado
                                            </p>
                                        </div>
                                    </CommandEmpty>
                                    {filteredCustomers.length > 0 && (
                                        <CommandGroup heading="Entregadores">
                                            {filteredCustomers.map((deliveryMan) => (
                                                <CommandItem
                                                    key={deliveryMan.id}
                                                    value={deliveryMan.id}
                                                    onSelect={() => {
                                                        field.onChange(deliveryMan.id)
                                                        setOpen(false)
                                                    }}
                                                    className="flex items-center gap-3 p-3"
                                                >
                                                    <div className="flex-1">
                                                        <p className="font-medium">{deliveryMan.name}</p>
                                                        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                                            <Phone className="h-3 w-3" />
                                                            {deliveryMan.user?.telefone}
                                                            {deliveryMan.user?.address && (
                                                                <>
                                                                    <span>•</span>
                                                                    <MapPin className="h-3 w-3" />
                                                                    {deliveryMan.user?.address}
                                                                </>
                                                            )}
                                                        </p>
                                                    </div>
                                                    {deliveryMan.id === field.value && (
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
        </div>
    )
}