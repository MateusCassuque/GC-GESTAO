'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'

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
        <Card className="w-full rounded-2xl border bg-card shadow-sm">
            <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    Despesas por Categoria
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Lista completa de todas as categorias de despesas e seus valores
                </p>
            </CardHeader>

            <CardContent>
                <div className="w-full overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-muted-foreground">
                            <tr className="border-b">
                                <th className="text-left py-3">Categoria</th>
                                <th className="text-center py-3">Quantidade</th>
                                <th className="text-right py-3">Valor</th>
                                <th className="text-right py-3 not-sm:hidden">% do Total</th>
                            </tr>
                        </thead>

                        <tbody>
                            {data.map((item, index) => {
                                const percent = ((item.total / totalAmount) * 100).toFixed(1)

                                return (
                                    <motion.tr
                                        key={item.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="border-b last:border-none"
                                    >
                                        <td className="py-4">
                                            <span className="flex items-center gap-2">
                                                <span
                                                    className="w-3 h-3 shrink-0 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                                {item.name}
                                            </span>
                                        </td>

                                        <td className="text-center">
                                            <Badge variant="secondary">{item.quantity}</Badge>
                                        </td>

                                        <td className="text-right font-medium text-red-500">
                                            {formatCurrency(item.total)}
                                        </td>

                                        <td className="text-right text-muted-foreground not-sm:hidden">
                                            {percent}%
                                        </td>
                                    </motion.tr>
                                )
                            })}

                            {/* TOTAL */}
                            <tr className="bg-muted/40 font-semibold">
                                <td className="py-4">TOTAL</td>

                                <td className="text-center">
                                    <Badge className="bg-red-500 text-white">
                                        {totalQuantity}
                                    </Badge>
                                </td>

                                <td className="text-right text-red-600">
                                    {formatCurrency(totalAmount)}
                                </td>

                                <td className="text-right not-sm:hidden">100%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    )
}

function formatCurrency(value: number) {
    return new Intl.NumberFormat('pt-AO', {
        style: 'currency',
        currency: 'AOA',
        maximumFractionDigits: 0
    }).format(value)
}