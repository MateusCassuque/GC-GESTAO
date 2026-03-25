'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { useStore } from '@/store'
import { useOrderModal } from '@/store/orderModalStore'
import { motion } from 'framer-motion'
import { useEffect } from 'react'

interface TopCustomersTableProps {
    deliveryMans: Array<{ _count: { deliveryManId: number }, deliveryManId: string }>
}

export function TopDeliveriesTable({ deliveryMans }: TopCustomersTableProps) {
    const { deliveryMans: deliveryManList, loadDeliverys } = useOrderModal()
    const { currentStore } = useStore()

    useEffect(() => {
        if (currentStore?.id) loadDeliverys(currentStore.id)
    }, [currentStore])

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="rounded-xl border bg-card shadow p-4"
        >
            <h3 className="mb-4 text-lg font-semibold">Principais Entregadores</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Entregador</TableHead>
                        <TableHead className="text-right">Total Entrege</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {deliveryMans.map((deliveryMan, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-mono text-xs">
                                {deliveryManList.find(e => e.id === deliveryMan.deliveryManId)?.name}
                            </TableCell>
                            <TableCell className="text-right">
                                {deliveryMan._count.deliveryManId}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </motion.div>
    )
}