import { DeliveryStatus, OrderHistory, OrderStatus } from "@prisma/client"
import { IOrderItem, IStore, ITransaction, IDelivery, ICustomer, IUser, IProduto } from "."



export interface IOrder extends IOrderCreate {
    id: string
    status: OrderStatus
    createdAt: Date

    delivery?: IDelivery | null
    deliveryAddress: string | null
    deliveryFee?: number | null
    deliveredAt: Date | null

    store?: IStore
    transactions: ITransaction[]

    reviews: IAvaliacao[] | []

    items: IOrderItem[]
    customer?: ICustomer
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
    deliveryFee?: number | null
    deliveredAt: Date | null
    createdAt: Date

    customer: {
        id: string
        name: string
        user?: {
            telefone?: string | null
            address?: string | null
        }
        telefone?: string | null
        address?: string | null
    }

    store?: IStore
    orderHistories?: OrderHistory[]
    reviews: IAvaliacao[] | []

    items: Array<{
        id: string
        quantity: number
        price: number
        product: {
            id: string
            name: string
        }
        name?: string
        productId?: string
        lotId?: string | null
    }>

    delivery?: {
        id: string
        status: DeliveryStatus
        startedAt?: Date
        completedAt?: Date
        deliveryMan: {
            id: string
            name: string
        } | null
    } | null
}

export type OrderFormData = {
    customerId?: string
    local?: boolean
    subtotal?: number
    total?: number
    customer?: CustomerInlineData
    items: Array<{
        id?: string
        name: string
        productId: string
        lotId: string
        quantity: number
        price: number
        product?: {
            id: string
            name: string
        }
    }>
    deliveryAddress?: string
    deliveryManId?: string
    deliveryManName?: string
    deliveredAt?: Date | string
    deliveryFee?: number | null
    status?: OrderStatus

    deliveryId?: string
    storeId?: string
    delivery?: CustomerInlineData
}

export type CustomerInlineData = {
    name: string
    telefone?: string
    address?: string
}


export interface AvaliacaoBase {
    rating: number
    comment: string
    userId: string
    productId: string
    orderId: string
    userName: string
}

export interface IAvaliacao extends AvaliacaoBase {
    id: string
    user?: IUser
    product?: IProduto
    createdAt: Date
}