'use client'

import { motion } from 'framer-motion'
import { PieChart } from 'lucide-react'
import { SectionCard } from '@/components/layout/SectionCard'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { formatCurrency } from '@/lib/utils'

type Category = {
    name: string
    color: string
    quantity: number
    total: number
}

type Props = {
    data: Category[]
}

export function ExpensesByCategoryDetails({ data }: Props) {
    const totalAmount = data.reduce((acc, item) => acc + item.total, 0)
    const totalQuantity = data.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <SectionCard
            title="Despesas por categoria"
            description="Lista completa das categorias de despesas e respetivos valores"
            icon={PieChart}
            flush
        >
            {data.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1.5 px-5 py-10 text-center">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                        <PieChart className="size-5" />
                    </span>
                    <p className="text-sm font-medium">Sem despesas por categoria</p>
                    <p className="text-xs text-muted-foreground">
                        Assim que existirem despesas registadas, o detalhe aparece aqui.
                    </p>
                </div>
            ) : (
                <div className="w-full overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="pl-5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Categoria
                                </TableHead>
                                <TableHead className="text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Quantidade
                                </TableHead>
                                <TableHead className="text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    Valor
                                </TableHead>
                                <TableHead className="hidden pr-5 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:table-cell">
                                    % do total
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {data.map((item, index) => {
                                const percent = totalAmount !== 0 ? ((item.total / totalAmount) * 100).toFixed(1) : '0.0'

                                return (
                                    <motion.tr
                                        key={`${item.name}-${index}`}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.04 }}
                                        className="border-b transition-colors hover:bg-muted/30 last:border-none"
                                    >
                                        <TableCell className="py-3.5 pl-5">
                                            <span className="flex items-center gap-2.5 text-sm font-medium">
                                                <span
                                                    className="size-2.5 shrink-0 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                {item.name}
                                            </span>
                                        </TableCell>

                                        <TableCell className="py-3.5 text-center">
                                            <Badge variant="secondary" className="tabular-nums">
                                                {item.quantity}
                                            </Badge>
                                        </TableCell>

                                        <TableCell className="py-3.5 text-right font-medium tabular-nums text-rose-600 dark:text-rose-400">
                                            {formatCurrency(item.total)}
                                        </TableCell>

                                        <TableCell className="hidden py-3.5 pr-5 text-right text-sm tabular-nums text-muted-foreground sm:table-cell">
                                            {percent}%
                                        </TableCell>
                                    </motion.tr>
                                )
                            })}

                            <TableRow className="bg-muted/40 font-semibold hover:bg-muted/40">
                                <TableCell className="py-3.5 pl-5 text-sm">Total</TableCell>
                                <TableCell className="py-3.5 text-center">
                                    <Badge className="bg-rose-500 text-white tabular-nums hover:bg-rose-500">
                                        {totalQuantity}
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-3.5 text-right tabular-nums text-rose-600 dark:text-rose-400">
                                    {formatCurrency(totalAmount)}
                                </TableCell>
                                <TableCell className="hidden py-3.5 pr-5 text-right text-sm tabular-nums sm:table-cell">
                                    100%
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            )}
        </SectionCard>
    )
}
