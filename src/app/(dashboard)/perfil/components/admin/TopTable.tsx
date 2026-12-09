'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils'
import { ITop } from '@/types/admin'
import { motion } from 'framer-motion'
import { SectionCard } from '@/components/layout/SectionCard'

interface TopCustomersTableProps {
    tops: ITop[]
    title: string,
    name: string
    isValue?: boolean
    isTotal?: boolean
}

export function TopTable({ tops, title, name, isTotal, isValue }: TopCustomersTableProps) {

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
        >
            <SectionCard title={title} flush>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>{name}</TableHead>
                                {isTotal ? <TableHead className="text-right">Total</TableHead> : null}
                                {isValue ? <TableHead className="text-right">Valor</TableHead> : null}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tops.map((top) => (
                                <TableRow key={top.id} className="cursor-pointer transition-colors hover:bg-primary/5">
                                    <TableCell className="font-medium">
                                        {top.name}
                                    </TableCell>
                                    {isTotal ? <TableCell className="text-right font-medium tabular-nums">
                                        {top.count}
                                    </TableCell> : null}
                                    {isValue ? <TableCell className="text-right font-medium tabular-nums">
                                        {formatCurrency(top.sum || 0)}
                                    </TableCell> : null}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </SectionCard>
        </motion.div>
    )
}