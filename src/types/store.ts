import { Payment, Plan, Subscription, SubscriptionStatus } from "@prisma/client"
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
    planId?: string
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
    subscriptions?: {
        id: string
        status: SubscriptionStatus
        storeId: string
        createdAt: Date
        planId: string
        currentPeriodEnd: Date
        plan?: Plan | null
    } | null,
    payments?: Payment[] | null,

}

export interface ISubscriptionCreate {
    storeId: string
    planId: string
}

export interface ISubscription {
    id: string
    status: SubscriptionStatus
    storeId: string
    createdAt: Date
    planId: string
    currentPeriodEnd: Date
    plan?: Plan | null
}