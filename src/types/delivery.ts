import { DeliveryStatus } from "@prisma/client"


export interface IDelivery {
    id: string
    status: DeliveryStatus
    createdAt: Date
    orderId: string
    deliveryManId: string
}