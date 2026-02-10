import { OrderStatus } from "@prisma/client"
import { IOrderItem, IStore, ITransaction, IDelivery } from "."



export interface IOrder extends IOrderCreate{
    id: string
    status: OrderStatus
    createdAt: Date

    delivery?: IDelivery | null

    store?:IStore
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

