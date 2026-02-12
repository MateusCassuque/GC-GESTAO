'use client'

import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { format } from 'date-fns'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { Skeleton } from '@/components/ui/skeleton'
import { useOrders } from '@/store/ordersStore'
import { toast } from 'sonner'

export default function OrdersPage() {
    const { orders, fetchOrders, confirmOrder, cancelOrder, loading } = useOrders()
    const [selectedOrder, setSelectedOrder] = useState<any>(null)

    useEffect(() => {
        fetchOrders()
    }, [])

    const handleConfirm = async (id: string) => {
        try {
            await confirmOrder(id)
            toast.success('Pedido entregue!')
        } catch {
            toast.error('Não foi possível confirmar a entrega.')
        }
    }

    const handleCancel = async (id: string) => {
        try {
            await cancelOrder(id)
            toast.success('Pedido cancelado')
        } catch {
            toast.error('Não foi possível cancelar o pedido.')
        }
    }

    const getStatusBadge = (status: 'PENDENTE' | 'ENTREGUE' | 'CANCELADO') => {
        const colors = {
            PENDENTE: 'text-yellow-600 border-yellow-600',
            ENTREGUE: 'text-green-600 border-green-600',
            CANCELADO: 'text-red-600 border-red-600',
        }
        return <Badge variant="outline" className={colors[status] || ''}>{status}</Badge>
    }

    const calculateSubtotal = (product: any) => product.price * product.quantity

    return (
        <div className="p-4 md:p-6 space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold">🛒 Pedidos</h1>

            {loading ? (
                <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                        <Skeleton key={i} className="h-12 w-full rounded-lg" />
                    ))}
                </div>
            ) : (
                <Table className="border rounded-lg overflow-hidden">
                    <TableHeader className="hidden sm:table-header-group">
                        <TableRow className="bg-gray-100 dark:bg-gray-800">
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Cliente</TableHead>
                            <TableHead>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.map((order) => (
                            <motion.tr
                                key={order.id}
                                whileHover={{ scale: 1.01 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                                className="flex flex-col sm:table-row mb-4 sm:mb-0 border sm:border-0 rounded-lg sm:rounded-none p-3 sm:p-0"
                            >
                                <TableCell className="flex justify-between sm:table-cell mb-1 sm:mb-0">
                                    <span className='sm:hidden'>Total:</span>
                                    <span>{order.total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</span>
                                </TableCell>
                                <TableCell className="flex justify-between sm:table-cell mb-1 sm:mb-0">
                                    <span className='sm:hidden'>Status:</span>
                                    {getStatusBadge(order.status)}
                                </TableCell>
                                <TableCell className="flex justify-between sm:table-cell mb-1 sm:mb-0">
                                    <span className='sm:hidden'>Data:</span>
                                    <span>{format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm')}</span>
                                </TableCell>
                                <TableCell className="flex justify-between sm:table-cell mb-1 sm:mb-0">
                                    <span className='sm:hidden'>Cliente:</span>
                                    <span>{order.customerName}</span>
                                </TableCell>
                                <TableCell className="flex flex-wrap gap-2 sm:table-cell">
                                    {/* Modal de detalhes */}
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button size="sm" variant="ghost" onClick={() => setSelectedOrder(order)}>
                                                Ver detalhes
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-lg sm:max-w-2xl">
                                            <DialogHeader>
                                                <DialogTitle>Detalhes do Pedido</DialogTitle>
                                            </DialogHeader>
                                            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                                                <p><strong>ID:</strong> {order.id}</p>
                                                <p><strong>Cliente:</strong> {order.customerName}</p>
                                                <p><strong>Status:</strong> {order.status}</p>
                                                <p><strong>Data:</strong> {format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm')}</p>

                                                <div className="overflow-x-auto">
                                                    <Table>
                                                        <TableHeader>
                                                            <TableRow className="bg-gray-100 dark:bg-gray-800">
                                                                <TableHead>Produto</TableHead>
                                                                <TableHead>Qtd</TableHead>
                                                                <TableHead>Preço unit.</TableHead>
                                                                <TableHead>Subtotal</TableHead>
                                                            </TableRow>
                                                        </TableHeader>
                                                        <TableBody>
                                                            {order.products.map((p: any, idx: number) => (
                                                                <TableRow key={idx}>
                                                                    <TableCell>{p.name}</TableCell>
                                                                    <TableCell>{p.quantity}</TableCell>
                                                                    <TableCell>{p.price.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                                                    <TableCell>{calculateSubtotal(p).toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                                                </TableRow>
                                                            ))}
                                                            <TableRow>
                                                                <TableCell colSpan={3} className="text-right font-bold">Total</TableCell>
                                                                <TableCell className="font-bold">{order.total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}</TableCell>
                                                            </TableRow>
                                                        </TableBody>
                                                    </Table>
                                                </div>
                                            </div>
                                            <DialogClose asChild>
                                                <Button className="mt-4 w-full">Fechar</Button>
                                            </DialogClose>
                                        </DialogContent>
                                    </Dialog>

                                    {order.status === 'PENDENTE' && (
                                        <>
                                            <Button size="sm" variant="outline" onClick={() => handleConfirm(order.id)} className='mr-2'>
                                                Confirmar entrega
                                            </Button>

                                            <Button size="sm" variant="destructive" onClick={() => handleCancel(order.id)}>
                                                Cancelar
                                            </Button>
                                        </>
                                    )}
                                </TableCell>
                            </motion.tr>
                        ))}
                    </TableBody>
                </Table>
            )}
        </div>
    )
}