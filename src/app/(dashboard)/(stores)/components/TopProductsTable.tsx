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
import { SectionCard } from '@/components/layout/SectionCard'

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
        >
            <SectionCard title="Produtos Vendidos" description="Por quantidade vendida" flush>
                <div className="overflow-x-auto">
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
                                    <TableCell className="font-medium">
                                        {productList.find(e => e.id === product.productId)?.name || '—'}
                                    </TableCell>
                                    <TableCell className="text-right font-medium tabular-nums">
                                        {product._sum.quantity}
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