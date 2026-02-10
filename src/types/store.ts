import { IBalance, ICategory, INotification, IOrder, IProduto, ITransaction, IUser } from "."
import { IDespesas } from "./despesas"


export interface IStore extends IStoreCreate {
    id: string
    createdAt: Date
    isActive: boolean
}

export interface IStoreCreate {
    name: string
    description?: string | null
}

export interface IStoreShow extends IStore {
    users: IUser[]
    notifications: INotification[]
    products: IProduto[]
    orders: IOrder[]
    transactions: ITransaction[]
    
    balances?: IBalance | null

    expenses: IDespesas[]

    productCategories: ICategory[]

}
