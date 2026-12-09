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
import { SectionCard } from '@/components/layout/SectionCard'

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
        >
            <SectionCard
                title="Principais Entregadores"
                description="Por número de entregas concluídas"
                flush
            >
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Entregador</TableHead>
                                <TableHead className="text-right">Total Entregue</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {deliveryMans.map((deliveryMan, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">
                                        {deliveryManList.find(e => e.id === deliveryMan.deliveryManId)?.name || '—'}
                                    </TableCell>
                                    <TableCell className="text-right font-medium tabular-nums">
                                        {deliveryMan._count.deliveryManId}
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
