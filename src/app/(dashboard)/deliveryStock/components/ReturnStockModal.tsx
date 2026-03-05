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
import { returnDeliveryStock } from "@/db/stock/returnStockFromDelivery"


export function ReturnStockModal({ stock }: any) {

    const [quantity, setQuantity] = useState(1)

    async function handleReturn() {

        await returnDeliveryStock({
            deliveryStockId: stock.id,
            quantity
        })

    }

    return (
        <Dialog>

            <DialogTrigger asChild>
                <Button size="sm" variant="secondary">
                    Devolver
                </Button>
            </DialogTrigger>

            <DialogContent>

                <DialogHeader>
                    <DialogTitle>
                        Devolver para Loja
                    </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">

                    <Input
                        type="number"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(Number(e.target.value))
                        }
                    />

                    <Button
                        className="w-full"
                        onClick={handleReturn}
                    >
                        Confirmar Devolução
                    </Button>

                </div>

            </DialogContent>

        </Dialog>
    )
}