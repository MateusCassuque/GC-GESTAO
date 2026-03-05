"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { TransferStockModal } from "../TransferStockModal"
import { ReturnStockModal } from "../ReturnStockModal"
import { IStockDelivery } from "@/types/deliveryStock"
import { formatCurrency } from "@/lib/utils"


type Props = {
    data: IStockDelivery[]
}

export function DeliveryStockTable({ data }: Props) {

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <Card className="p-6">

                <table className="w-full text-sm">

                    <thead>
                        <tr className="text-muted-foreground text-left">

                            <th>Entregador</th>
                            <th>Produto</th>
                            <th>Lote</th>
                            <th>Qtd</th>
                            <th>Valor</th>
                            <th></th>

                        </tr>
                    </thead>

                    <tbody>

                        {data.map((stock) => {
                            return (
                                <tr
                                    key={stock.id}
                                    className="border-t"
                                >

                                    <td className="py-3">
                                        {stock.deliveryMan?.name}
                                    </td>

                                    <td>
                                        {stock.product?.name}
                                    </td>

                                    <td>
                                        {stock.lotId?.slice(0, 6)}
                                    </td>

                                    <td>
                                        {stock.quantityAssigned}
                                    </td>

                                    <td>
                                        {formatCurrency(stock?.salePrice || 0)}
                                    </td>

                                    <td className="flex gap-2 justify-end">

                                        <TransferStockModal stock={stock} />

                                        <ReturnStockModal stock={stock} />

                                    </td>

                                </tr>
                            )
                        })}

                    </tbody>

                </table>

            </Card>
        </motion.div>
    )
}