'use client'

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { useOrderModal } from '@/store/orderModalStore'
import { motion } from 'framer-motion'

interface TopProductsTableProps {
    products: Array<{ _sum: { quantity: number }, productId: string }>
}

export function TopProductsTable({ products }: TopProductsTableProps) {
    const { products: productList } = useOrderModal()

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-2xl border bg-card p-4 shadow"
        >
            <h3 className="mb-4 text-lg font-semibold">Produtos Mais Vendidos</h3>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Produto</TableHead>
                        <TableHead className="text-right">Quantidade</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {products.map((product, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-mono text-xs">
                                {productList.find(e => e.id === product.productId)?.name}
                            </TableCell>
                            <TableCell className="text-right">{product._sum.quantity}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </motion.div>
    )
}