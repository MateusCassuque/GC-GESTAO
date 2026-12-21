// Arquivo: components/orders/OrderCard.tsx
'use client'

import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import {
    Clock,
    User,
    Package,
    MapPin,
    Phone,
    ChevronRight,
    MoreVertical,
    Eye,
    Edit,
    Receipt,
    Copy,
    Check,
    ShoppingBag,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Progress } from '@/components/ui/progress'
import { OrderWithRelations } from '@/types'
import { TruckIcon } from '@heroicons/react/20/solid'
import { StatusSelect } from './OrderModal/components/ReviewStep/StatusSelect'
import { Form } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { OrderStatus } from '@prisma/client'
import { useOrderStore } from '@/store'
import { useEffect, useState } from 'react'
import { copyObjectPretty, formatCurrency, formatDate, cn } from '@/lib/utils'
import { useTransactionsModal } from '../../finances/components/modalTransactions/useModal'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const statusConfig = {
    PENDENTE: {
        label: 'Pendente',
        color: 'bg-amber-500',
        soft: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
        icon: Clock,
        progress: 0,
    },
    CONFIRMADA: {
        label: 'Confirmada',
        color: 'bg-sky-500',
        soft: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400',
        icon: Receipt,
        progress: 25,
    },
    EM_PREPARACAO: {
        label: 'Em Preparação',
        color: 'bg-violet-500',
        soft: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-400',
        icon: Package,
        progress: 50,
    },
    PRONTA: {
        label: 'Pronta',
        color: 'bg-emerald-500',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
        icon: Package,
        progress: 75,
    },
    EM_ENTREGA: {
        label: 'Em Rota',
        color: 'bg-orange-500',
        soft: 'bg-orange-500/10 text-orange-700 ring-orange-500/20 dark:text-orange-400',
        icon: MapPin,
        progress: 90,
    },
    ENTREGUE: {
        label: 'Entregue',
        color: 'bg-primary',
        soft: 'bg-primary/10 text-primary ring-primary/20',
        icon: Package,
        progress: 100,
    },
    CANCELADA: {
        label: 'Cancelada',
        color: 'bg-red-500',
        soft: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
        icon: Package,
        progress: 0,
    },
}

interface OrderCardProps {
    order: OrderWithRelations
    isCustomer?: boolean
    onView: () => void
    onEdit: () => void
    onDelete?: () => void
    onDeliveryAssignment: () => void
    variant?: 'grid' | 'list'
}

export function OrderCard({ order, onView, onEdit, onDeliveryAssignment, variant = 'grid', isCustomer }: OrderCardProps) {
    const status = statusConfig[order.status as keyof typeof statusConfig]
    const StatusIcon = status.icon
    const formattedDate = format(new Date(order.createdAt), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })
    const { marcarEntrega, cancelar } = useOrderStore()
    const [copy, setCopy] = useState(false)
    const { openModal } = useTransactionsModal()
    const { push } = useRouter()

    const form = useForm({ defaultValues: { status: '' as OrderStatus } })
    const statusSchange = form.watch('status')

    const customerPhone = order.customer?.user?.telefone || order.customer?.telefone
    const customerAddress = order.customer?.user?.address || order.customer?.address
    const totalUnits = order.items?.reduce((acc, item) => acc + item.quantity, 0) || 0

    useEffect(() => {
        if (!statusSchange) return

        if (statusSchange === 'EM_ENTREGA') {
            const confirm = window.confirm(`Tem certeza que deseja alterar o estado da entrega?`)
            if (confirm) marcarEntrega(order.id)
        } else if (statusSchange === 'ENTREGUE') {
            const confirm = window.confirm(`Tem certeza que deseja finalizar a entrega?`)
            if (confirm) openModal('COMPLETE_ORDER', undefined, undefined, undefined, order.id)
        } else if (statusSchange === 'CANCELADA') {
            const confirm = window.confirm(`Tem certeza que deseja cancelar a entrega?`)
            if (confirm) cancelar(order.id)
        }

        form.reset({ status: '' as OrderStatus })
    }, [statusSchange, form, marcarEntrega, cancelar, openModal, order.id])

    if (variant === 'list') {
        return (
            <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ y: -1 }}
                className="group"
                onClick={e => {
                    e.stopPropagation()
                    e.preventDefault()
                    push(`/orders/${order.id}`)
                }}
            >
                <div className="surface surface-hover relative flex flex-col gap-3 overflow-hidden rounded-2xl p-4 sm:flex-row sm:items-center sm:gap-4">
                    <div className={cn('absolute inset-y-3 left-0 w-1 rounded-full sm:static sm:h-12 sm:shrink-0', status.color)} />

                    <div className="flex min-w-0 flex-1 items-start justify-between gap-3 sm:items-center">
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <p className="text-sm font-semibold tracking-tight">#{order.id.slice(-8)}</p>
                                <span className={cn(
                                    'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1',
                                    status.soft
                                )}>
                                    <StatusIcon className="size-3" />
                                    {status.label}
                                </span>
                            </div>
                            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formattedDate}
                            </p>
                        </div>

                        <p className="shrink-0 text-base font-semibold tabular-nums sm:hidden">
                            {formatCurrency(order.total)}
                        </p>
                    </div>

                    <div className="min-w-0 flex-1">
                        {isCustomer ? (
                            <div className="space-y-1">
                                {order.items.map(item => (
                                    <div key={item.id} className="min-w-0">
                                        <p className="truncate text-sm font-medium">{item.product?.name}</p>
                                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <ShoppingBag className="h-3 w-3" />
                                            {item.quantity} x {formatCurrency(item.price)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                <p className="truncate text-sm font-medium">
                                    {order.customer?.name || 'Cliente não informado'}
                                </p>
                                {customerPhone ? (
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                                        <Phone className="h-3 w-3" />
                                        {customerPhone}
                                    </p>
                                ) : null}
                            </>
                        )}
                    </div>

                    {isCustomer ? null : (
                        <>
                            <div className="hidden w-24 shrink-0 md:block">
                                <Badge variant="outline" className="gap-1 text-[11px] font-medium text-muted-foreground">
                                    <Package className="h-3 w-3" />
                                    {order.items?.length} {order.items?.length === 1 ? 'item' : 'itens'}
                                </Badge>
                                {totalUnits > 0 ? (
                                    <p className="mt-1 text-[11px] text-muted-foreground">
                                        {totalUnits} {totalUnits === 1 ? 'unidade' : 'unidades'}
                                    </p>
                                ) : null}
                            </div>

                            <div className="hidden w-24 shrink-0 sm:block">
                                <Progress value={status.progress} className="h-1.5 w-full" />
                                <p className="mt-1 text-[11px] text-muted-foreground">{status.progress}%</p>
                            </div>
                        </>
                    )}

                    <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                        <p className="hidden text-base font-semibold tabular-nums sm:block">
                            {formatCurrency(order.total)}
                        </p>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            onClick={e => e.stopPropagation()}
                            asChild
                        >
                            <Link href={`/orders/${order.id}`} onClick={e => e.stopPropagation()} aria-label={`Ver pedido #${order.id.slice(-8)}`}>
                                <Eye className="h-4 w-4" />
                            </Link>
                        </Button>

                        <span className="flex size-8 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary">
                            <ChevronRight className="h-4 w-4" />
                        </span>
                    </div>
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 300 }}
        >
            <Card
                className="group cursor-pointer overflow-hidden border-0 py-0 shadow-[var(--shadow-card)] ring-1 ring-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
                onClick={onView}
            >
                <div className={cn('h-[3px]', status.color)} />

                <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                #{order.id.slice(-8)}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3 shrink-0" />
                                {formattedDate}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                            <Button
                                variant="secondary"
                                size="icon"
                                onPointerLeave={() => setCopy(false)}
                                className="size-8 cursor-pointer"
                                aria-label="Copiar resumo do pedido"
                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    setCopy(true)
                                    await copyObjectPretty({
                                        Cliente: order.customer?.name,
                                        telefone: customerPhone,
                                        Produtos: order.items.map((item) => `${item.quantity} - ${item.product?.name}`),
                                        Local: order.deliveryAddress,
                                        Horário: formatDate(order.delivery?.startedAt || ''),
                                        Total: formatCurrency(order.total),
                                    })
                                }}
                            >
                                {copy ? <Check className="size-4" /> : <Copy className="size-4" />}
                            </Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                    <Button
                                        variant="ghost"
                                        className="size-8 p-0"
                                        aria-label={`Ações do pedido #${order.id.slice(-8)}`}
                                    >
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Ações</DropdownMenuLabel>

                                    <Form {...form}>
                                        <form>
                                            {order.delivery ? (
                                                order.delivery.status === 'ATRIBUIDA'
                                                    ? <StatusSelect form={form} mode="run" notBord />
                                                    : order.delivery.status === 'EM_ENTREGA'
                                                        ? <StatusSelect form={form} mode="stop" notBord />
                                                        : order.delivery.status === 'CANCELADA'
                                                            ? <StatusSelect form={form} mode="active" notBord />
                                                            : undefined
                                            ) : (
                                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDeliveryAssignment() }}>
                                                    <TruckIcon className="h-4 w-4 mr-1 text-orange-500" />
                                                    Agendar Entrega
                                                </DropdownMenuItem>
                                            )}
                                        </form>
                                    </Form>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation() }} asChild>
                                        <Link href={`/orders/${order.id}`} onClick={(e) => e.stopPropagation()}>
                                            <Eye className="mr-2 h-4 w-4" />
                                            Detalhes
                                        </Link>
                                    </DropdownMenuItem>

                                    {order.status !== 'ENTREGUE' ? (
                                        <>
                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit() }}>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Editar
                                            </DropdownMenuItem>
                                        </>
                                    ) : undefined}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="pb-3">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1',
                            status.soft
                        )}>
                            <StatusIcon className="size-3" />
                            {status.label}
                        </span>
                        <Badge variant="outline" className="text-[11px] font-medium text-muted-foreground">
                            {order.items?.length} {order.items?.length === 1 ? 'item' : 'itens'}
                        </Badge>
                    </div>

                    <Progress value={status.progress} className="mb-4 h-1" />

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                            <User className="h-4 w-4 shrink-0 text-muted-foreground" />
                            <span className="truncate font-medium">{order.customer?.name || 'Cliente não informado'}</span>
                        </div>

                        {customerPhone && (
                            <p className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Phone className="h-3.5 w-3.5 shrink-0" />
                                {customerPhone}
                            </p>
                        )}

                        {(order.deliveryAddress || customerAddress) && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <MapPin className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate">{order.deliveryAddress || customerAddress}</span>
                            </div>
                        )}

                        {order.delivery?.deliveryMan?.name && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <TruckIcon className="h-3.5 w-3.5 shrink-0" />
                                <span className="truncate">Entregador: {order.delivery.deliveryMan.name}</span>
                            </div>
                        )}
                    </div>

                    {order.items?.length ? (
                        <div className="mt-3 rounded-xl border bg-muted/30 px-3 py-2">
                            <p className="truncate text-xs font-medium">
                                {order.items[0]?.product?.name}
                                {order.items.length > 1 ? (
                                    <span className="text-muted-foreground">
                                        {' '}+{order.items.length - 1} {order.items.length - 1 === 1 ? 'outro item' : 'outros itens'}
                                    </span>
                                ) : null}
                            </p>
                            {totalUnits > 0 ? (
                                <p className="mt-0.5 text-[11px] text-muted-foreground">
                                    {totalUnits} {totalUnits === 1 ? 'unidade' : 'unidades'}
                                </p>
                            ) : null}
                        </div>
                    ) : null}
                </CardContent>

                <CardFooter className="flex items-center justify-between border-t bg-muted/20 px-5 py-3">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Total</p>
                        <p className="text-lg font-semibold tracking-tight tabular-nums">{formatCurrency(order.total)}</p>
                    </div>

                    <span className="flex size-8 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:ring-primary">
                        <ChevronRight className="h-4 w-4" />
                    </span>
                </CardFooter>
            </Card>
        </motion.div>
    )
}
