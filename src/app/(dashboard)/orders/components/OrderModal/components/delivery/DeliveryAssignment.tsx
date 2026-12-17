'use client'

import { useMemo } from 'react'
import z from 'zod'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateOrderModal, useOrderModal } from '@/store/orderModalStore'
import { useOrderStore, useStore } from '@/store'
import { ModalFooter } from '../ModalFooter'
import { DeliverySearch } from './deliverySearch'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Banknote, CalendarClock, MapPin, Store, Truck } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'

function toDateTimeLocal(value?: Date | string | null) {
    if (!value) return ''
    const date = value instanceof Date ? value : new Date(value)
    if (Number.isNaN(date.getTime())) return ''

    const pad = (part: number) => String(part).padStart(2, '0')
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

type schemaType = {
    startedAt?: string
    deliveryManId?: string
    deliveryAddress?: string
    deliveryFee?: number
    local?: boolean
}

export function DeliveryAssignment() {
    const { currentStore } = useStore()
    const { mode, setStep, setDirection, closeModal, editingOrder, deliveryMans } = useOrderModal()
    const { createOrderData, setOrderData } = useCreateOrderModal()
    const { isSaving, assignDelivery, fetchOrderById } = useOrderStore()
    const delivery = mode === 'delivery'

    const schema = useMemo(
        () =>
            z
                .object({
                    startedAt: z.string().optional(),
                    deliveryManId: z.string().optional(),
                    deliveryAddress: z.string().optional(),
                    deliveryFee: z
                        .number({ invalid_type_error: 'Informe um valor válido' })
                        .min(0, 'A taxa não pode ser negativa')
                        .optional(),
                    local: z.boolean().optional(),
                })
                .superRefine((data, ctx) => {
                    if (delivery && !data.deliveryManId) {
                        ctx.addIssue({
                            code: z.ZodIssueCode.custom,
                            path: ['deliveryManId'],
                            message: 'Selecione um entregador',
                        })
                    }

                    if (!delivery && !data.local) {
                        if (!data.deliveryAddress || data.deliveryAddress.trim().length < 5) {
                            ctx.addIssue({
                                code: z.ZodIssueCode.custom,
                                path: ['deliveryAddress'],
                                message: 'Informe o endereço de entrega',
                            })
                        }
                    }

                    if (data.startedAt && Number.isNaN(new Date(data.startedAt).getTime())) {
                        ctx.addIssue({
                            code: z.ZodIssueCode.custom,
                            path: ['startedAt'],
                            message: 'Data inválida',
                        })
                    }
                }),
        [delivery]
    )

    const defaultValues = useMemo<schemaType>(
        () => ({
            startedAt: toDateTimeLocal(
                createOrderData?.deliveredAt ?? editingOrder?.delivery?.startedAt
            ),
            deliveryManId:
                createOrderData?.deliveryManId || editingOrder?.delivery?.deliveryMan?.id || '',
            deliveryAddress: createOrderData?.deliveryAddress ?? editingOrder?.deliveryAddress ?? '',
            deliveryFee: createOrderData?.deliveryFee ?? editingOrder?.deliveryFee ?? 0,
            local: createOrderData?.local ?? false,
        }),
        [createOrderData, editingOrder]
    )

    const form = useForm<schemaType>({
        resolver: zodResolver(schema),
        defaultValues,
        mode: 'onSubmit',
    })

    const onSubmit = form.handleSubmit(async (data: schemaType) => {
        const isLocal = data.local === true

        if (delivery) {
            if (!editingOrder || !currentStore?.id) return

            const res = await assignDelivery(
                editingOrder.id,
                data.deliveryManId || '',
                currentStore.id,
                data.startedAt || undefined
            )

            if (res) {
                await fetchOrderById(editingOrder.id)
                closeModal()
            }
            return
        }

        if (isLocal) {
            setOrderData({
                local: true,
                deliveredAt: data.startedAt || undefined,
                deliveryManId: undefined,
                deliveryManName: undefined,
                deliveryAddress: undefined,
                deliveryFee: 0,
            })
        } else {
            setOrderData({
                local: false,
                deliveredAt: data.startedAt || undefined,
                deliveryManId: data.deliveryManId || undefined,
                deliveryManName: deliveryMans.find((man) => man.id === data.deliveryManId)?.name,
                deliveryAddress: data.deliveryAddress?.trim() || undefined,
                deliveryFee: Number(data.deliveryFee) || 0,
            })
        }

        setStep(4)
        setDirection(1)
    })

    const local = form.watch('local')

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
        >
            <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                    <Truck className="size-4" />
                </span>
                <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-tight tracking-tight">
                        {delivery ? 'Atribuir entregador' : 'Dados de entrega'}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        {delivery
                            ? 'Escolha o entregador responsável e confirme a data prevista.'
                            : mode === 'buy'
                                ? 'Indique o endereço onde pretende receber a encomenda.'
                                : 'Defina o endereço, o entregador e a taxa de entrega.'}
                    </p>
                </div>
            </div>

            <Form {...form}>
                <form onSubmit={onSubmit} className="space-y-4">
                    {!local ? (
                        <div className="rounded-2xl border bg-card/60 p-4 sm:p-5">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {mode !== 'buy' ? (
                                    <>
                                        <DeliverySearch form={form} />

                                        <FormField
                                            name="startedAt"
                                            control={form.control}
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Data e hora prevista</FormLabel>
                                                    <FormControl>
                                                        <div className="relative">
                                                            <CalendarClock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                                            <Input
                                                                type="datetime-local"
                                                                className="h-10 rounded-xl pl-9"
                                                                {...field}
                                                            />
                                                        </div>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </>
                                ) : null}

                                <div className="sm:col-span-2">
                                    <FormField
                                        name="deliveryAddress"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Endereço de entrega</FormLabel>
                                                <FormControl>
                                                    {delivery ? (
                                                        <div className="flex items-start gap-2 rounded-xl border bg-muted/30 px-3 py-2.5 text-sm">
                                                            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                                                            <span>{field.value || 'Sem endereço registado'}</span>
                                                        </div>
                                                    ) : (
                                                        <Textarea
                                                            rows={2}
                                                            placeholder="Rua, número, bairro, ponto de referência..."
                                                            className="resize-none rounded-xl"
                                                            {...field}
                                                        />
                                                    )}
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                {mode !== 'buy' && !delivery ? (
                                    <FormField
                                        name="deliveryFee"
                                        control={form.control}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Taxa de entrega (Kz)</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Banknote className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            step="0.01"
                                                            placeholder="0,00"
                                                            className="h-10 rounded-xl pl-9 tabular-nums"
                                                            value={field.value ?? 0}
                                                            onChange={(event) =>
                                                                field.onChange(Number(event.target.value))
                                                            }
                                                        />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ) : null}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-start gap-2 rounded-2xl border border-dashed bg-muted/20 p-4 text-sm text-muted-foreground">
                            <Store className="mt-0.5 size-4 shrink-0" />
                            <p>
                                Compra local: o pedido será registado como entregue no balcão, sem taxa
                                nem dados de entrega.
                            </p>
                        </div>
                    )}

                    {mode === 'create' ? (
                        <FormField
                            name="local"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <label
                                            className={cn(
                                                'flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm',
                                                field.value ? 'border-primary/30 bg-primary/[0.04]' : 'bg-card/60'
                                            )}
                                        >
                                            <Checkbox
                                                checked={field.value}
                                                onCheckedChange={(checked) => field.onChange(checked === true)}
                                            />
                                            <span className="font-medium">Compra local</span>
                                            <span className="ml-auto text-xs text-muted-foreground">
                                                Sem entrega
                                            </span>
                                        </label>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    ) : null}
                </form>
            </Form>

            <ModalFooter
                textButton={delivery ? 'Atribuir entregador' : undefined}
                loading={isSaving}
                onCancel={closeModal}
                notBack={delivery}
                notSave={!delivery}
                onNext={() => onSubmit()}
                onPrev={() => {
                    setStep(2)
                    setDirection(-1)
                }}
            />
        </motion.div>
    )
}
