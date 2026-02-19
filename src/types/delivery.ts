import { DeliveryStatus } from "@prisma/client"
import { IOrder } from "./orders"


export interface IDelivery {
    id: string
    status: DeliveryStatus
    createdAt: Date
    orderId: string
    deliveryManId: string

    order?:IOrder
}