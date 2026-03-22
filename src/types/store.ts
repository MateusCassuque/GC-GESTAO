import { IBalance, ICategory, INotification, IOrder, IProduto, ITransaction, IUser } from "."
import { IDespesas } from "./despesas"


export interface IStore extends IStoreCreate {
    id: string
    createdAt: Date
    isActive: boolean

    theme: any
    slug?: string | null
}

export interface IStoreCreate {
    name: string
    description?: string | null
    telefone?: string | null
    email?: string | null
    address?: string | null
    nif?: string | null

    logo?: string | null
    fileId?: string | null
}

export interface IStoreShow extends IStore {
    users?: IUser[]
    notifications?: INotification[]
    products?: IProduto[]
    orders?: IOrder[]
    transactions?: ITransaction[]

    balances?: IBalance | null

    expenses?: IDespesas[]

    productCategories?: ICategory[]

}
