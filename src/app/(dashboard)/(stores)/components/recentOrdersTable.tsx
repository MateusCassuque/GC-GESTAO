'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { OrderWithRelations } from '@/types'
import { motion } from 'framer-motion'
import { OrderModal } from '../../orders/components/OrderModal/OrderModal'
import { useOrderModal } from '@/store/orderModalStore'

interface TopCustomersTableProps {
    orders?: OrderWithRelations[]
}

export function RecentOrdersTable({ orders }: TopCustomersTableProps) {
    const { openViewModal } = useOrderModal()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-xl border bg-card shadow p-4"
        >
            <h3 className="mb-4 text-lg font-semibold">Encomendas Recentes</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className='not-sm:hidden'>Entregador</TableHead>
                        <TableHead className='not-sm:hidden'>Endereço</TableHead>
                        <TableHead className=''>Cliente</TableHead>
                        <TableHead className=''>Estado</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders?.map((order, index) => (
                        <TableRow
                            key={index}
                            className={`cursor-pointer hover:text-primary hover:bg-border ${Number.isInteger((index + 1) / 2) ? 'bg-primary text-white' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation()
                                e.preventDefault()
                                openViewModal(order)
                            }}>
                            <TableCell className="font-mono text-xs not-sm:hidden">
                                {order.delivery?.deliveryMan?.name}
                            </TableCell>


                            <TableCell className="font-mono text-xs not-sm:hidden">
                                {order.deliveryAddress}
                            </TableCell>

                            <TableCell className="font-mono text-xs">
                                {order.customer?.name}
                            </TableCell>

                            <TableCell className="font-mono text-xs">
                                {order.status==='EM_ENTREGA'?'EM ROTA':order.status}
                            </TableCell>

                            <TableCell className="text-right">
                                {order.total}
                            </TableCell>

                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <OrderModal />

        </motion.div>
    )
}