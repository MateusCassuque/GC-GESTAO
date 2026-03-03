import { IStore } from "./store"
import { ICategory } from "./category"
import { IOrderItem } from "./orderItems"


export interface IProduto extends IProdutoCreate {
    id: string
    createdAt: Date
    isActive: boolean

    store?: IStore
    category?: ICategory
    orderItems?: IOrderItem
}

export interface IProdutoCreate {
    name: string
    storeId: string
    price: number
    stock: number
    type?: string
    typeMove?: string
    size?: string
    color?: string
    images: string[] | []
    middleStock: number
    slowStock: number
    categoryId?: string | null
    categoryName?: string | null


    expiryAt?: Date
    cost: number
}