import { IStore } from "./store"
import { IProduto } from "./product"


export interface ICategory extends ICategoreCreate {
    id: string
    isActive: boolean

    store?: IStore
    products?: IProduto

    createdAt: Date,
    udatedAt: Date
}

export interface ICategoreCreate {
    name: string
    storeId: string
}