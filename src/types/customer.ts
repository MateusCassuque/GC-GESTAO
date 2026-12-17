import type { IOrder } from './orders'
import type { IUser } from './user'

export interface ICustomer {
    name: string
    id: string
    userId: string
    storeId: string

    user?: IUser
    orders?: IOrder[]

    createdAt: Date
    updatedAt: Date
}