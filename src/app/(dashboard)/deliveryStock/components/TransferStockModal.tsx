"use client"

import { useState } from "react"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { transferDeliveryStock } from "@/db/stock/transferDeliveryStock"


export function TransferStockModal({ stock }: any) {

    const [quantity, setQuantity] = useState(1)
    const [deliveryManId, setDeliveryManId] = useState("")

    async function handleTransfer() {

        await transferDeliveryStock({
            fromDeliveryStockId: stock.id,
            toDeliveryManId: deliveryManId,
            quantity
        })

    }

    return (
        <Dialog>

            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    Transferir
                </Button>
            </DialogTrigger>

            <DialogContent>

                <DialogHeader>
                    <DialogTitle>
                        Transferir Stock
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">

                    <Input
                        placeholder="ID do entregador destino"
                        value={deliveryManId}
                        onChange={(e) =>
                            setDeliveryManId(e.target.value)
                        }
                    />

                    <Input
                        type="number"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(Number(e.target.value))
                        }
                    />

                    <Button
                        className="w-full"
                        onClick={handleTransfer}
                    >
                        Confirmar Transferência
                    </Button>

                </div>

            </DialogContent>

        </Dialog>
    )
}