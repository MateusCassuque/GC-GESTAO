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
import { IOrder } from '@/types'
import { TruckIcon } from '@heroicons/react/20/solid'
import { StatusSelect } from './OrderModal/components/ReviewStep/StatusSelect'
import { Form } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { OrderStatus } from '@prisma/client'
import { useFinance, useOrderStore } from '@/store'
import { useEffect, useState } from 'react'
import { copyObjectPretty, formatCurrency, formatDate, cn } from '@/lib/utils'
import { useTransactionsModal } from '../../finances/components/modalTransactions/useModal'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const statusConfig = {
    PENDENTE: {
        label: 'Pendente',
        color: 'bg-yellow-500',
        textColor: 'text-yellow-700',
        borderColor: 'border-yellow-200',
        bgLight: 'bg-yellow-50',
        soft: 'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-400',
        icon: Clock,
        progress: 0,
    },
    CONFIRMADA: {
        label: 'Confirmada',
        color: 'bg-blue-500',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
        bgLight: 'bg-blue-50',
        soft: 'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-400',
        icon: Receipt,
        progress: 25,
    },
    EM_PREPARACAO: {
        label: 'Em Preparação',
        color: 'bg-purple-500',
        textColor: 'text-purple-700',
        borderColor: 'border-purple-200',
        bgLight: 'bg-purple-50',
        soft: 'bg-violet-500/10 text-violet-700 ring-violet-500/20 dark:text-violet-400',
        icon: Package,
        progress: 50,
    },
    PRONTA: {
        label: 'Pronta',
        color: 'bg-green-500',
        textColor: 'text-green-700',
        borderColor: 'border-green-200',
        bgLight: 'bg-green-50',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
        icon: Package,
        progress: 75,
    },
    EM_ENTREGA: {
        label: 'Em Rota',
        color: 'bg-orange-500',
        textColor: 'text-orange-700',
        borderColor: 'border-orange-200',
        bgLight: 'bg-orange-50',
        soft: 'bg-orange-500/10 text-orange-700 ring-orange-500/20 dark:text-orange-400',
        icon: MapPin,
        progress: 90,
    },
    ENTREGUE: {
        label: 'Entregue',
        color: 'bg-emerald-500',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
        bgLight: 'bg-emerald-50',
        soft: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-400',
        icon: Package,
        progress: 100,
    },
    CANCELADA: {
        label: 'Cancelada',
        color: 'bg-red-500',
        textColor: 'text-red-700',
        borderColor: 'border-red-200',
        bgLight: 'bg-red-50',
        soft: 'bg-red-500/10 text-red-700 ring-red-500/20 dark:text-red-400',
        icon: Package,
        progress: 0,
    },
}

interface OrderCardProps {
    order: IOrder
    isCustomer?: boolean
    onView: () => void
    onEdit: () => void
    onDelete: () => void
    onDeliveryAssignment: () => void
    variant?: 'grid' | 'list'
}

export function OrderCard({ order, onView, onEdit, onDelete, onDeliveryAssignment, variant = 'grid', isCustomer }: OrderCardProps) {
    const status = statusConfig[order.status as keyof typeof statusConfig]
    const StatusIcon = status.icon
    const formattedDate = format(new Date(order.createdAt), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })
    const { marcarEntrega, cancelar } = useOrderStore()
    const [copy, setCopy] = useState(false)
    const { openModal } = useTransactionsModal()
    const { push } = useRouter()


    const form = useForm({ defaultValues: { status: '' as OrderStatus } })

    const statusSchange = form.watch('status')

    useEffect(() => {
        if (statusSchange) {
            if (statusSchange === 'EM_ENTREGA') {
                const confirm = window.confirm(`Tem certeza que deseja  alterar o estado da entrega?`)
                if (!confirm) return
                marcarEntrega(order.id)
                return
            } else if (statusSchange === 'ENTREGUE') {
                const confirm = window.confirm(`Tem certeza que deseja  finalizar a entrega?`)
                if (!confirm) return

                openModal('COMPLETE_ORDER', undefined, undefined, undefined, order.id)
            } else if (statusSchange === 'CANCELADA') {
                const confirm = window.confirm(`Tem certeza que deseja cancelar a entrega?`)
                if (!confirm) return
                cancelar(order.id)
            }
        }

    }, [statusSchange])


    if (variant === 'list') {
        return (
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.01 }}
                className="group mx-2"
                onClick={e => {
                    e.stopPropagation()
                    e.preventDefault()
                    push(`/orders/${order.id}`)
                }}
            >
                <div className="surface surface-hover flex items-center gap-4 rounded-2xl p-4">
                    <div className={`h-12 w-1 rounded-full ${status.color}`} />

                    <div className="flex-1 grid sm:grid-cols-6 grid-cols-2 gap-6 items-center">
                        <div className="col-span-1">
                            <p className="text-sm font-semibold tracking-tight">#{order.id.slice(-8)}</p>
                            <p className="text-xs text-muted-foreground">{formattedDate}</p>
                        </div>

                        {isCustomer ?
                            <div className="col-span-1">
                                {order.items.map(it => {
                                    return (
                                        <>
                                            <p className="font-medium ">{it.product?.name}</p>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <ShoppingBag className="h-3 w-3" />
                                                {it.quantity} x {formatCurrency(it.price)}
                                            </p>
                                        </>
                                    )
                                })}
                            </div>
                            : <div className="col-span-1">
                                <p className="font-medium ">{order.customer?.name || 'Cliente não informado'}</p>
                                {order.customer?.user?.telefone && (
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Phone className="h-3 w-3" />
                                        {order.customer?.user.telefone}
                                    </p>
                                )}
                            </div>
                        }

                        {isCustomer ? null : <div className="col-span-1">
                            <Badge variant="outline" className="gap-1">
                                <Package className="h-3 w-3" />
                                {order.items?.length} itens
                            </Badge>
                        </div>}

                        <div className="col-span-1">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${status.color}`} />
                                <span className="text-sm font-medium">{status.label}</span>
                            </div>
                            <Progress value={status.progress} className="h-1 w-20 mt-1" />
                        </div>

                        <div className="col-span-1">
                            <p className="text-lg font-bold">{formatCurrency(order.total)}</p>
                        </div>

                        <div className="col-span-1 flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" onClick={e => {
                                e.stopPropagation()
                            }} asChild>
                                <Link href={`/orders/${order.id}`}>
                                    <Eye className="h-4 w-4" />
                                </Link>
                            </Button>

                            {/* <Button variant="ghost" size="icon" onClick={onEdit}>
                                <Edit className="h-4 w-4" />
                            </Button> */}

                            {/* <Button variant="ghost" size="icon" onClick={onDelete}>
                                <Trash2 className="h-4 w-4" />
                            </Button> */}
                        </div>
                    </div>
                </div>
            </motion.div>
        )
    }


    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Card className="group cursor-pointer overflow-hidden border-0 shadow-[var(--shadow-card)] ring-1 ring-border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]" onClick={onView}>
                <div className={`h-[3px] ${status.color}`} />

                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                                #{order.id.slice(-8)}
                            </p>
                            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formattedDate}
                            </p>
                        </div>

                        <div className=" flex items-center gap-2">
                            <Button variant={'secondary'}
                                size="icon"
                                onPointerLeave={(e) => {
                                    setCopy(false)
                                }}
                                className='cursor-pointer'

                                onClick={async (e) => {
                                    e.stopPropagation()
                                    e.preventDefault()
                                    setCopy(true)
                                    await copyObjectPretty({
                                        Cliente: order.customer?.name,
                                        telefone: order.customer?.user?.telefone,
                                        Produtos: order.items.map((e) => { return `${e.quantity} - ${e.product?.name}` }),
                                        Local: order.deliveryAddress,
                                        Horário: formatDate(order.delivery?.startedAt || ''),
                                        Total: formatCurrency(order.total),
                                    })
                                }}> {copy ? <Check className="size-4" /> : <Copy className="size-4" />} </Button>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                        <MoreVertical className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Ações</DropdownMenuLabel>

                                    <Form {...form}> <form>
                                        {
                                            order.delivery ?
                                                order.delivery.status === 'ATRIBUIDA' ? <StatusSelect form={form} mode='run' notBord />
                                                    : order.delivery.status === 'EM_ENTREGA' ? <StatusSelect form={form} mode='stop' notBord />
                                                        : order.delivery.status === 'CANCELADA' ? <StatusSelect form={form} mode='active' notBord />
                                                            : undefined
                                                : <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDeliveryAssignment() }}>
                                                    <TruckIcon className="h-4 w-4 mr-1 text-orange-500" />
                                                    Agendar Entrega
                                                </DropdownMenuItem>
                                        }

                                    </form> </Form>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation() }} asChild>
                                        <Link href={`/orders/${order.id}`}>
                                            <Eye className="mr-2 h-4 w-4" />
                                            Detalhes
                                        </Link>
                                    </DropdownMenuItem>
                                    {/* <DropdownMenuSeparator /> */}
                                    {order.status != 'ENTREGUE' ?
                                        <>
                                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit() }}>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Editar
                                            </DropdownMenuItem>
                                        </>
                                        : undefined}

                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                    </div>
                </CardHeader>

                <CardContent className="pb-2">
                    <div className="mb-4 flex items-center justify-between gap-2">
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
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="truncate">{order.customer?.name || 'Cliente não informado'}</span>
                        </div>
                        {order.customer?.user?.telefone && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {order.customer?.user.telefone}
                            </p>
                        )}

                        {order.customer?.user?.address && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span className="truncate">{order.customer?.user.address}</span>
                            </div>
                        )}
                    </div>
                </CardContent>

                <CardFooter className="flex justify-between items-center border-t bg-muted/20 pt-3">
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