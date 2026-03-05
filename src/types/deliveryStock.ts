import { DeliveryStockStatus } from "@prisma/client"
import { IDeliveryMan } from "./delivery"


export interface IStockDelivery {
    id: string
    createdAt: Date
    deliveryManId: string
    productId: string
    status: DeliveryStockStatus
    updatedAt: Date
    lotId: string | null
    quantitySold: number
    quantityAssigned: number
    quantityRemaining: number
    quantityReturned: number
    unitCost: number
    salePrice: number | null


    deliveryMan?:IDeliveryMan
    product?: {
        id: string,
        name: string,
        price: number
    },

    lot?: {
        id: string,
        unitCost: number
    }
}

