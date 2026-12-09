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
import { SectionCard } from '@/components/layout/SectionCard'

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
        >
            <SectionCard
                title={title ? title : 'Usuários por Função'}
                description="Distribuição da equipa e clientes"
                flush
            >
                <div className="overflow-x-auto">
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
                                    <TableCell className="text-right font-medium tabular-nums">
                                        {user._count}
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
