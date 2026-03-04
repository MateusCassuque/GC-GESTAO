import { DeliveryStatus } from "@prisma/client"
import { IOrder } from "./orders"
import { IUser } from "./user"


export interface IDelivery {
    id: string
    status: DeliveryStatus
    createdAt: Date
    orderId: string
    deliveryManId: string
    startedAt?: Date
    completedAt?: Date

    deliveryMan?: IDeliveryMan
    orders?: IOrder[]
}

export interface IDeliveryMan {
    id: string
    name: string
    createdAt: Date
    updatedAt: Date
    userId: string
    telefone: string | null
    address: string | null

    user?: IUser
    deliveries?: IDelivery[]
    // docInfo: JsonValue | null
}