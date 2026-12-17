'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, User, UserPlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ModalFooter } from '../ModalFooter'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'

const schema = z.object({
    name: z.string().trim().min(3, 'O nome deve ter pelo menos 3 caracteres'),
    telefone: z.string().trim().min(3, 'O telefone é obrigatório'),
    address: z.string().trim().min(3, 'O endereço é obrigatório'),
})

type schemaType = z.infer<typeof schema>

export function NewCustomerForm({ onCancel }: { onCancel: () => void }) {
    const { setOrderData, createOrderData, } = useCreateOrderModal()
    const { setStep, setDirection, mode, closeModal, editingOrder } = useOrderModal()

    const customerDefaults = createOrderData?.customer?.name
        ? createOrderData.customer
        : mode === 'edit'
            ? editingOrder?.customer
            : undefined

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: customerDefaults?.name || '',
            telefone: customerDefaults?.telefone || editingOrder?.customer?.user?.telefone || '',
            address: customerDefaults?.address || editingOrder?.customer?.user?.address || '',
        },
    })

    const nextSubmit = form.handleSubmit((data: schemaType) => {
        setOrderData({
            customerId: '',
            customer: {
                name: data.name.trim(),
                telefone: data.telefone.trim(),
                address: data.address.trim(),
            },
        })
        if (mode === 'buy') {
            setStep(3)
        } else {
            setStep(2)
        }
        setDirection(1)
    })

    const handleCancel = () => {
        if (mode === 'buy') {
            closeModal()
            return
        }
        setOrderData({ customer: undefined, customerId: '' })
        onCancel()
    }

    return (
        <div className="space-y-4">
            <Form {...form}>
                <form onSubmit={nextSubmit}>
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 rounded-2xl border bg-card/60 p-4 sm:p-5"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                                    <UserPlus className="size-4" />
                                </span>
                                <div>
                                    <h4 className="text-sm font-semibold leading-tight">Novo cliente</h4>
                                    <p className="text-xs text-muted-foreground">Dados de contacto e entrega</p>
                                </div>
                            </div>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="size-8 rounded-lg text-muted-foreground"
                                onClick={handleCancel}
                                aria-label="Cancelar novo cliente"
                            >
                                <X className="size-4" />
                            </Button>
                        </div>

                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome completo</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                            <Input
                                                placeholder="Ex.: Maria João dos Santos"
                                                className="h-10 rounded-xl pl-9"
                                                autoFocus
                                                {...field}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid gap-4 sm:grid-cols-2">
                            <FormField
                                control={form.control}
                                name="telefone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Telefone</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Phone className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                                <Input
                                                    placeholder="(+244) 999 123 999"
                                                    className="h-10 rounded-xl pl-9"
                                                    {...field}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Endereço de entrega</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <MapPin className="pointer-events-none absolute left-3 top-3 size-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Rua, número, bairro, ponto de referência..."
                                                className="h-10 rounded-xl pl-9"
                                                {...field}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </motion.div>
                </form>
            </Form>

            <ModalFooter
                loading={false}
                onCancel={handleCancel}
                onPrev={() => { }}
                onNext={() => { nextSubmit() }}
                notSave
            />
        </div>
    )
}
