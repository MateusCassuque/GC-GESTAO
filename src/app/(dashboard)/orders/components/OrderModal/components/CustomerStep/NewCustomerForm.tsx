'use client'

import { motion } from 'framer-motion'
import { UserPlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'
import z from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ModalFooter } from '../ModalFooter'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'

const schema = z.object({
    name: z.string().min(3, 'Nome curto de mais❌'),
    address: z.string().min(3, 'Endereço é obrigatório'),
    telefone: z.string().min(3, 'Telefone é obrigatório'),
})

type schemaType = z.infer<typeof schema>

export function NewCustomerForm({ onCancel }: { onCancel: any }) {
    const { setOrderData, createOrderData, closeModal, } = useCreateOrderModal()
    const { setStep, setDirection, mode } = useOrderModal()

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: createOrderData?.customer?.name || '',
            telefone: createOrderData?.customer?.telefone || '',
            address: createOrderData?.customer?.address || ''
        }
    })


    const nextSubmit = form.handleSubmit((data: schemaType) => {
        if (mode === 'buy') {
            setStep(3)
        } else {
            setStep(2)
        }
        setOrderData({ customer: { ...data } })
        setDirection(1)
    })

    return (
        <>
            <Form {...form}>
                <form onSubmit={nextSubmit}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4 border mb-2 rounded-lg p-4 bg-muted/50"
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
                                onClick={() => {
                                    onCancel()
                                    setOrderData({
                                        customer: {
                                            name: '',
                                            telefone: '',
                                            address: '',
                                        }
                                    })
                                }}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        <FormField
                            control={form.control}
                            name="name"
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
                            name="telefone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Telefone</FormLabel>
                                    <FormControl>
                                        <Input placeholder="(+244) 999 123 999" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="address"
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
                </form>
            </Form>

            <ModalFooter
                loading={false}
                onCancel={() => {
                    if (mode === 'buy') {
                        setStep(2)
                        setDirection(-1)
                    } else { closeModal() }
                }}
                onPrev={() => {

                }}
                onNext={() => { nextSubmit() }}
                notSave
                textButton='Proxímo'
            />
        </>
    )
}