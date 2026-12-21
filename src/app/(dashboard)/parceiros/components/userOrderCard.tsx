// Arquivo: components/orders/OrderCard.tsx
'use client'

import { motion } from 'framer-motion'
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
    Trash2,
    Receipt,
    Currency,
    Truck,
    CopyCheck,
    Copy,
    Check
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
import { Form } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { OrderStatus } from '@prisma/client'
import { useOrderStore, useUsers } from '@/store'
import { useEffect, useState } from 'react'
import { copyObjectPretty, formatCurrency, formatDate } from '@/lib/utils'
import { toast } from 'sonner'
import { StatusSelect } from '../../orders/components/OrderModal/components/ReviewStep/StatusSelect'
import Link from 'next/link'

const statusConfig = {
    PENDENTE: {
        label: 'Pendente',
        color: 'bg-yellow-500',
        textColor: 'text-yellow-700',
        borderColor: 'border-yellow-200',
        bgLight: 'bg-yellow-50',
        icon: Clock,
        progress: 0,
    },
    CONFIRMADA: {
        label: 'Confirmada',
        color: 'bg-blue-500',
        textColor: 'text-blue-700',
        borderColor: 'border-blue-200',
        bgLight: 'bg-blue-50',
        icon: Receipt,
        progress: 25,
    },
    EM_PREPARACAO: {
        label: 'Em Preparação',
        color: 'bg-purple-500',
        textColor: 'text-purple-700',
        borderColor: 'border-purple-200',
        bgLight: 'bg-purple-50',
        icon: Package,
        progress: 50,
    },
    PRONTA: {
        label: 'Pronta',
        color: 'bg-green-500',
        textColor: 'text-green-700',
        borderColor: 'border-green-200',
        bgLight: 'bg-green-50',
        icon: Package,
        progress: 75,
    },
    EM_ENTREGA: {
        label: 'Em Rota',
        color: 'bg-orange-500',
        textColor: 'text-orange-700',
        borderColor: 'border-orange-200',
        bgLight: 'bg-orange-50',
        icon: MapPin,
        progress: 90,
    },
    ENTREGUE: {
        label: 'Entregue',
        color: 'bg-emerald-500',
        textColor: 'text-emerald-700',
        borderColor: 'border-emerald-200',
        bgLight: 'bg-emerald-50',
        icon: Package,
        progress: 100,
    },
    CANCELADA: {
        label: 'Cancelada',
        color: 'bg-red-500',
        textColor: 'text-red-700',
        borderColor: 'border-red-200',
        bgLight: 'bg-red-50',
        icon: Package,
        progress: 0,
    },
}

interface OrderCardProps {
    order: IOrder
    onView: () => void
    // onEdit: () => void
    // onDelete: () => void
    // onDeliveryAssignment: () => void
    // variant?: 'grid' | 'list'
}

export const UserOrderCard: React.FC<OrderCardProps> = ({ order, onView }) => {
    const status = statusConfig[order.status as keyof typeof statusConfig]
    const StatusIcon = status.icon
    const formattedDate = formatDate(order.createdAt)
    const { marcarEntrega, completarEntrega } = useOrderStore()
    const [copy, setCopy] = useState(false)
    const { currentParceiro, fetchUserById } = useUsers()

    const form = useForm({ defaultValues: { status: '' as OrderStatus } })

    const statusSchange = form.watch('status')

    useEffect(() => {
        if (statusSchange) {
            if (statusSchange === 'EM_ENTREGA') {
                const confirm = window.confirm(`Tem certeza que deseja  alterar o estado da entrega?`)
                if (!confirm) return
                const res = marcarEntrega(order.id)
                return
            } else if (statusSchange === 'ENTREGUE') {
                const confirm = window.confirm(`Tem certeza que deseja  finalizar a entrega?`)
                if (!confirm) return
                const res = completarEntrega(order.id)
                return
            }
            fetchUserById(currentParceiro?.id || '')
        }

    }, [statusSchange])


    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
        >
            <Card className="overflow-hidden group cursor-pointer" onClick={onView}>
                <div className={`h-1 ${status.color}`} />

                <CardHeader className="pb-2">
                    <div className="flex flex-wrap justify-between items-start gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="font-mono text-sm text-muted-foreground">
                                #{order.id.slice(-8)}
                            </p>
                            <p className="text-xs text-muted-foreground flex flex-wrap items-center gap-1 mt-1">
                                <Clock className="h-3 w-3 shrink-0" />
                                {formattedDate}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                            <Button variant={'secondary'}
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
                                }}> {copy ? <Check /> : <Copy />} </Button>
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
                                            order.status === 'EM_PREPARACAO' ||
                                                order.status === 'CONFIRMADA' ||
                                                order.status === 'PENDENTE'
                                                ? <StatusSelect form={form} mode='run' notBord />
                                                : order.status === 'EM_ENTREGA' ?
                                                    <>
                                                        {(currentParceiro?.role === 'ADMIN' || currentParceiro?.role === 'STORE_OWNER' || currentParceiro?.role === 'STORE_SALES')
                                                            ? < StatusSelect form={form} mode='stop' notBord /> : null}
                                                    </>
                                                    : undefined
                                        }
                                    </form> </Form>

                                    <DropdownMenuSeparator />

                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation() }} asChild>
                                        <Link href={`/orders/${order.id}`}>
                                            <Eye className="mr-2 h-4 w-4" />
                                            Detalhes
                                        </Link>
                                    </DropdownMenuItem>
                                    {order.status === 'PENDENTE' ? <DropdownMenuItem onClick={(e) => { e.stopPropagation(); toast.info('Em construção') }}>
                                        <Edit className="mr-2 h-4 w-4" />
                                        Editar
                                    </DropdownMenuItem> : undefined}
                                    <DropdownMenuSeparator />
                                    {/* <DropdownMenuItem
                                        onClick={(e) => { e.stopPropagation(); toast.info('Em construção') }}
                                        className="text-red-600 focus:text-red-600"
                                    >
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Excluir
                                    </DropdownMenuItem> */}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>

                    </div>
                </CardHeader>

                <CardContent className="pb-2">
                    <div className="mb-3 flex items-start gap-2">
                        <div className={`shrink-0 rounded-lg p-2 ${status.bgLight}`}>
                            <StatusIcon className={`h-4 w-4 ${status.textColor}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="min-w-0 truncate text-sm font-medium">{status.label}</span>
                                <Badge variant="outline" className="text-xs">
                                    {order.items?.length} {order.items?.length === 1 ? 'item' : 'itens'}
                                </Badge>
                            </div>
                            <Progress value={status.progress} className="h-1 mt-1" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                            <User className="h-4 w-4 shrink-0 text-muted-foreground" />
                            <span className="truncate">{order.customer?.name || 'Cliente não informado'}</span>
                        </div>
                        {order.customer?.user?.telefone && (
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Phone className="h-3 w-3 shrink-0" />
                                <span className="truncate">{order.customer?.user.telefone}</span>
                            </p>
                        )}

                        {order.customer?.user?.address && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4 shrink-0" />
                                <span className="truncate">{order.customer?.user.address}</span>
                            </div>
                        )}
                    </div>
                </CardContent>

                <CardFooter className="flex flex-wrap justify-between items-center gap-2 pt-3 border-t">
                    <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Total</p>
                        <p className="break-words text-lg font-bold">{order.total.toLocaleString('pt-AO', { currency: 'AOA', style: 'currency' })}</p>
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => { e.stopPropagation(); onView() }}
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    )
}