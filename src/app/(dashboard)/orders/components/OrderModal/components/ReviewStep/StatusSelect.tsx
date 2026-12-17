'use client'

import { Button } from '@/components/ui/button'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { copyObjectPretty, formatCurrency, formatDate, cn } from '@/lib/utils'
import { useOrderModal } from '@/store/orderModalStore'
import { Check, Copy, ExternalLink, Truck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const statusConfig: Record<string, { label: string; dot: string; soft: string }> = {
    PENDENTE: {
        label: 'Pendente',
        dot: 'bg-amber-500',
        soft: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
    },
    EM_PREPARACAO: {
        label: 'Em preparação',
        dot: 'bg-violet-500',
        soft: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-400',
    },
    PRONTA: {
        label: 'Pronta',
        dot: 'bg-emerald-500',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
    },
    CONFIRMADA: {
        label: 'Confirmada',
        dot: 'bg-sky-500',
        soft: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400',
    },
    EM_ENTREGA: {
        label: 'Em rota',
        dot: 'bg-orange-500',
        soft: 'bg-orange-500/10 text-orange-700 ring-orange-500/20 dark:text-orange-400',
    },
    ENTREGUE: {
        label: 'Entregue',
        dot: 'bg-primary',
        soft: 'bg-primary/10 text-primary ring-primary/20',
    },
    CANCELADA: {
        label: 'Cancelada',
        dot: 'bg-red-500',
        soft: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
    },
}

export function StatusSelect({
    form,
    mode: modeState,
    notBord,
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    form: any
    notBord?: boolean
    mode: 'create' | 'run' | 'stop' | 'active'
}) {
    const statusList =
        modeState === 'create'
            ? Object.entries(statusConfig).filter(
                  ([key]) => key === 'PENDENTE' || key === 'EM_PREPARACAO' || key === 'CONFIRMADA'
              )
            : modeState === 'run'
                ? Object.entries(statusConfig).filter(
                      ([key]) => key === 'EM_ENTREGA' || key === 'CANCELADA'
                  )
                : modeState === 'active'
                    ? Object.entries(statusConfig).filter(([key]) => key === 'EM_ENTREGA')
                    : Object.entries(statusConfig).filter(
                          ([key]) => key === 'ENTREGUE' || key === 'CANCELADA'
                      )

    const { mode } = useOrderModal()

    return (
        <>
            {mode !== 'view' ? (
                <FormField
                    name="status"
                    control={form.control}
                    render={({ field }) => (
                        <FormItem
                            className={cn(
                                !notBord && 'rounded-2xl border bg-card/60 p-4 sm:p-5'
                            )}
                        >
                            {notBord ? null : (
                                <FormLabel className="flex items-center gap-2">
                                    <Truck className="size-4 text-primary" />
                                    Status do pedido
                                </FormLabel>
                            )}
                            <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                    <SelectTrigger
                                        className={cn(
                                            'h-10 rounded-xl',
                                            notBord && 'border-none px-0 shadow-none'
                                        )}
                                        onClick={(event) => event.stopPropagation()}
                                    >
                                        <SelectValue
                                            placeholder={
                                                notBord ? 'Alterar o status' : 'Selecione o status'
                                            }
                                        />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {statusList.map(([key, config]) => (
                                        <SelectItem
                                            key={key}
                                            value={key}
                                            onClick={(event) => event.stopPropagation()}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={cn('size-2 rounded-full', config.dot)}
                                                />
                                                {modeState === 'run' || modeState === 'stop'
                                                    ? 'Marcar'
                                                    : undefined}{' '}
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
            ) : null}
        </>
    )
}

export function StatusSelected() {
    const { editingOrder, mode, closeModal } = useOrderModal()
    const [copied, setCopied] = useState(false)

    if (mode !== 'view' && mode !== 'edit') return null

    const config = editingOrder?.status
        ? statusConfig[editingOrder.status] ?? {
              label: editingOrder.status,
              dot: 'bg-muted-foreground',
              soft: 'bg-muted text-muted-foreground ring-border',
          }
        : undefined

    const statusBadge = config ? (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1',
                config.soft
            )}
        >
            <span className={cn('size-1.5 rounded-full', config.dot)} />
            {config.label}
        </span>
    ) : (
        <span className="text-sm text-muted-foreground">Sem estado</span>
    )

    if (mode === 'edit') {
        return (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border bg-card/60 p-4 sm:px-5">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                        Estado actual
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        O estado é alterado na página do pedido.
                    </p>
                </div>
                {statusBadge}
            </div>
        )
    }

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card/60 p-4 sm:px-5">
            <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Estado
                </span>
                {statusBadge}
            </div>

            <div className="flex items-center gap-2">
                <Button
                    variant="secondary"
                    size="sm"
                    className="rounded-xl"
                    onClick={async (event) => {
                        event.stopPropagation()
                        event.preventDefault()
                        setCopied(true)
                        await copyObjectPretty({
                            Cliente: editingOrder?.customer?.name,
                            telefone: editingOrder?.customer?.user?.telefone,
                            Produtos: editingOrder?.items.map(
                                (item) => `${item.quantity} - ${item.product?.name}`
                            ),
                            Local: editingOrder?.deliveryAddress,
                            Horário: formatDate(editingOrder?.delivery?.startedAt || ''),
                            Total: formatCurrency(editingOrder?.total || 0),
                        })
                        window.setTimeout(() => setCopied(false), 1800)
                    }}
                >
                    {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    Copiar
                </Button>

                <Button variant="secondary" size="sm" className="rounded-xl" asChild>
                    <Link
                        href={`/orders/${editingOrder?.id}`}
                        onClick={(event) => {
                            event.stopPropagation()
                            closeModal()
                        }}
                    >
                        <ExternalLink className="size-4" />
                        Abrir
                    </Link>
                </Button>
            </div>
        </div>
    )
}
