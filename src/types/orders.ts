import { DeliveryStatus, OrderStatus } from "@prisma/client"
import { IOrderItem, IStore, ITransaction, IDelivery } from "."



export interface IOrder extends IOrderCreate {
    id: string
    status: OrderStatus
    createdAt: Date

    delivery?: IDelivery | null

    store?: IStore
    transactions: ITransaction[]

    items: IOrderItem[]
}

export interface IOrderCreate {
    storeId: string
    customerId: string | null
    total: number
}

// const type = prisma.order.findFirst({
//     where: { id: '' }, include: {
//         delivery: true,
//         items: true,
//         store: true,
//         transactions: true,
//     }
// })
// import { prisma } from "@/lib/prisma"

export type OrderWithRelations = {
    id: string
    status: OrderStatus
    total: number
    deliveryAddress: string | null
    deliveryFee: number | null
    deliveredAt: Date | null
    createdAt: Date
    customer: {
        id: string
        name: string
        fone: string | null
        address: string | null
    }
    store: {
        id: string
        name: string
    }
    items: Array<{
        id: string
        quantity: number
        price: number
        product: {
            id: string
            name: string
        }
    }>
    delivery: {
        id: string
        status: DeliveryStatus
        deliveryMan: {
            id: string
            user: {
                name: string
            }
        } | null
    } | null
}

export type OrderFormData = {
    customerId?: string
    customer?: {
        name: string
        fone?: string
        address?: string
    }
    items: Array<{
        productId: string
        quantity: number
        price: number
    }>
    deliveryAddress?: string
    deliveryFee?: number
    status?: OrderStatus
}

export type CustomerInlineData = {
    name: string
    fone?: string
    address?: string
}