import { IUser } from "./user"

export interface ICustomer {
    name: string
    id: string
    userId: string
    storeId: string

    user?: IUser

    createdAt: Date
    updatedAt: Date
}