import { DeliveryStatus } from "@prisma/client"
import { IOrder } from "./orders"


export interface IDelivery {
    id: string
    status: DeliveryStatus
    createdAt: Date
    orderId: string
    deliveryManId: string

    deliveryMan?: IDeliveryMan
    order?: IOrder[]
}

export interface IDeliveryMan {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    telefone: string | null;
    address: string | null;
    // docInfo: JsonValue | null;
};