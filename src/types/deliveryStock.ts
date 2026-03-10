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


    deliveryMan?: {
        id: string,
        name: string,
    } | null,
    product?: {
        id: string,
        name: string,
        price: number
    } | null,

    lot?: {
        id: string,
        unitCost: number
    }
}

export interface IStockList {
    _sum: { quantityRemaining: number | null, quantityAssigned: number | null, quantitySold: number | null, quantityReturned: number | null }

    // product: {
    //   id: string,
    //   name: string,
    //   price: number
    // } | null,

    deliveryMan: {
        id: string,
        name: string,
        userId:string
    } | null,

    // id: string,

    deliveryManId: string,
    // lotId?: string | null,
    // unitCost: number,
    // salePrice: number,
    // productId: string,
}