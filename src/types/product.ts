
import { IStore } from "./store"
import { ICategory } from "./category"
import { IOrderItem } from "./orderItems"
import { DeliveryStock, StockHistory } from "@prisma/client"
import { IProductImage } from "./image"
import { IAvaliacao } from "./orders"


export interface IProduto extends IProdutoCreate {
    id: string
    createdAt: Date
    updatedAt?: Date
    isActive: boolean

    store?: IStore

    productImages: IProductImage[] | []

    lots: Lot[] | []
    reviews: IAvaliacao[] | []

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

    lotId?: string
    notLot?: boolean

    variante?: any
    description?: string
    expiryAt?: Date
    cost: number
}

export interface Lot {
    id: string
    expiryAt: Date | null
    createdAt: Date
    updatedAt: Date
    productId: string
    unitCost: number
    quantity: number
    sallerPrice: number

    variante?: any

    stockHistories: StockHistory[] | []
    deliveryStocks: DeliveryStock[] | []
}