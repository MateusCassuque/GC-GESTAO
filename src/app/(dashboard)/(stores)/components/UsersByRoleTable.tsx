'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { motion } from 'framer-motion'

interface UsersByRoleTableProps {
    users: Array<{ _count: number, role: string }>
    title?: string
    name?: string
}

export function UsersByRoleTable({ users, name, title }: UsersByRoleTableProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="rounded-lg shadow border bg-card p-4"
        >
            <h3 className="mb-4 text-lg font-semibold">{title ? title : 'Usuários por Função'}</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{name ? name : 'Função'}</TableHead>
                        <TableHead className="text-right">Quantidade</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">
                                {user.role === 'STORE_OWNER' ?
                                    'Gerente' : user.role === 'DELIVERY' ?
                                        'Entregador' : user.role === 'CUSTOMER' ?
                                            'Cliente' : user.role}
                            </TableCell>
                            <TableCell className="text-right">{user._count}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </motion.div>
    )
}