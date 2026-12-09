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
import { SectionCard } from '@/components/layout/SectionCard'
import { formatCurrency } from '@/lib/utils'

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
        >
            <SectionCard
                title="Encomendas Recentes"
                description="Clique numa linha para ver os detalhes"
                flush
            >
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='not-sm:hidden'>Entregador</TableHead>
                                <TableHead className='not-sm:hidden'>Endereço</TableHead>
                                <TableHead>Cliente</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead className="text-right">Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders?.map((order, index) => (
                                <TableRow
                                    key={index}
                                    className="cursor-pointer transition-colors hover:bg-primary/5"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        e.preventDefault()
                                        openViewModal(order)
                                    }}>
                                    <TableCell className="not-sm:hidden">
                                        {order.delivery?.deliveryMan?.name || '—'}
                                    </TableCell>

                                    <TableCell className="max-w-32 truncate text-muted-foreground not-sm:hidden">
                                        {order.deliveryAddress}
                                    </TableCell>

                                    <TableCell className="font-medium">
                                        {order.customer?.name}
                                    </TableCell>

                                    <TableCell>
                                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${order.status === 'EM_ENTREGA' ? 'bg-primary/10 text-primary' :
                                            order.status === 'ENTREGUE' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' :
                                                order.status === 'CANCELADA' ? 'bg-red-500/10 text-red-600 dark:text-red-400' :
                                                    'bg-muted text-muted-foreground'
                                            }`}>
                                            {order.status === 'EM_ENTREGA' ? 'Em rota' : order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                                        </span>
                                    </TableCell>

                                    <TableCell className="text-right font-medium tabular-nums">
                                        {formatCurrency(order.total)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <OrderModal />
            </SectionCard>
        </motion.div>
    )
}