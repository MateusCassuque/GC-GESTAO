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
            className="rounded-xl border bg-card shadow p-4"
        >
            <h3 className="mb-4 text-lg font-semibold">{title}</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{name}</TableHead>
                        {isTotal ? <TableHead className="text-right">Total</TableHead> : null}
                        {isValue ? <TableHead className="text-right">Valor</TableHead> : null}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {tops.map((top, index) => (
                        <TableRow key={top.id} className={`cursor-pointer hover:text-primary hover:bg-border ${Number.isInteger((index + 1) / 2) ? 'bg-primary text-white' : ''}`}>
                            <TableCell className="font-mono text-xs">
                                {top.name}
                            </TableCell>
                            {isTotal ? <TableCell className="text-right">
                                {top.count}
                            </TableCell> : null}
                            {isValue ? <TableCell className="text-right">
                                {formatCurrency(top.sum || 0)}
                            </TableCell> : null}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </motion.div>
    )
}