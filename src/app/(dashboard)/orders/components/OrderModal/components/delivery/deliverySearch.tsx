'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, MapPin, Phone, Search, UserRound } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from '@/components/ui/command'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useOrderModal } from '@/store/orderModalStore'
import { useStore } from '@/store'

export function DeliverySearch({
    form,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: any
}) {
    const [open, setOpen] = useState(false)
    const [search, setSearch] = useState('')
    const { deliveryMans, loadDeliverys } = useOrderModal()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) {
            loadDeliverys(currentStore.id)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentStore?.id])

    const filteredDeliveryMans = useMemo(() => {
        const term = search.trim().toLowerCase()
        if (!term) return deliveryMans

        return deliveryMans.filter((man) => {
            const phone = man.user?.telefone?.toLowerCase() || ''
            const address = man.user?.address?.toLowerCase() || ''
            return (
                man.name.toLowerCase().includes(term) ||
                phone.includes(term) ||
                address.includes(term)
            )
        })
    }, [deliveryMans, search])

    return (
        <FormField
            control={form.control}
            name="deliveryManId"
            render={({ field }) => {
                const selected = deliveryMans.find((man) => man.id === field.value)

                return (
                    <FormItem>
                        <FormLabel>Entregador</FormLabel>
                        <Popover
                            open={open}
                            onOpenChange={(value) => {
                                setOpen(value)
                                if (!value) setSearch('')
                            }}
                        >
                            <PopoverTrigger asChild>
                                <FormControl>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        role="combobox"
                                        aria-expanded={open}
                                        className={cn(
                                            'h-10 w-full justify-between rounded-xl border-border/70 bg-background px-3 text-left font-normal',
                                            !field.value && 'text-muted-foreground'
                                        )}
                                    >
                                        <span className="flex min-w-0 items-center gap-2">
                                            <UserRound className="size-4 shrink-0 text-muted-foreground" />
                                            <span className="truncate">
                                                {selected ? selected.name : 'Selecionar entregador...'}
                                            </span>
                                        </span>
                                        <Search className="size-4 shrink-0 opacity-50" />
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-[min(24rem,calc(100vw-2rem))] p-0" align="start">
                                <Command shouldFilter={false}>
                                    <CommandInput
                                        placeholder="Buscar por nome, telefone ou endereço..."
                                        value={search}
                                        onValueChange={setSearch}
                                    />
                                    {filteredDeliveryMans.length === 0 ? (
                                        <CommandEmpty className="py-6 text-center">
                                            <div className="space-y-1 px-4">
                                                <UserRound className="mx-auto size-8 text-muted-foreground" />
                                                <p className="text-sm font-medium">
                                                    Nenhum entregador encontrado
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Tente outro termo de pesquisa.
                                                </p>
                                            </div>
                                        </CommandEmpty>
                                    ) : null}
                                    {filteredDeliveryMans.length > 0 ? (
                                        <CommandGroup heading="Entregadores">
                                            <div className="max-h-72 overflow-y-auto">
                                                {filteredDeliveryMans.map((man) => (
                                                    <CommandItem
                                                        key={man.id}
                                                        value={man.id}
                                                        onSelect={() => {
                                                            field.onChange(man.id)
                                                            setOpen(false)
                                                            setSearch('')
                                                        }}
                                                        className="flex items-center gap-3 px-3 py-2.5"
                                                    >
                                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-semibold text-muted-foreground">
                                                            {man.name.slice(0, 1).toUpperCase()}
                                                        </div>
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate text-sm font-medium">
                                                                {man.name}
                                                            </p>
                                                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
                                                                {man.user?.telefone ? (
                                                                    <span className="inline-flex items-center gap-1">
                                                                        <Phone className="size-3" />
                                                                        {man.user.telefone}
                                                                    </span>
                                                                ) : null}
                                                                {man.user?.address ? (
                                                                    <span className="inline-flex items-center gap-1 truncate">
                                                                        <MapPin className="size-3 shrink-0" />
                                                                        <span className="truncate">
                                                                            {man.user.address}
                                                                        </span>
                                                                    </span>
                                                                ) : null}
                                                            </div>
                                                        </div>
                                                        {man.id === field.value ? (
                                                            <Check className="size-4 shrink-0 text-primary" />
                                                        ) : null}
                                                    </CommandItem>
                                                ))}
                                            </div>
                                        </CommandGroup>
                                    ) : null}
                                </Command>
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                )
            }}
        />
    )
}
