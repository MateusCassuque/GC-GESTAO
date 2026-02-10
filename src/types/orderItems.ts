

import { IStore } from "./store"
import { IProduto } from "./product"


export interface IOrderItem extends IOrderItemCreate {
    id: string
    products?: IProduto
    store?: IStore
}

export interface IOrderItemCreate {
    orderId: string
    price: number
    productId: string
    quantity: number
}