'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils';
import { useOrderModal } from '@/store/orderModalStore';
import { motion } from 'framer-motion'
import { SectionCard } from '@/components/layout/SectionCard'

interface TopCustomersTableProps {
    customers: Array<{ _sum: { total: number }; customerId: string }>
}

export function TopCustomersTable({ customers }: TopCustomersTableProps) {
    const { customers: customerList } = useOrderModal()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
        >
            <SectionCard title="Principais Clientes" description="Por valor total gasto" flush>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Cliente</TableHead>
                                <TableHead className="text-right">Total Gasto</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.map((customer, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">
                                        {customerList.find(e => e.id === customer.customerId)?.name || '—'}
                                    </TableCell>
                                    <TableCell className="text-right font-medium tabular-nums">
                                        {formatCurrency(customer._sum.total)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </SectionCard>
        </motion.div>
    )
}