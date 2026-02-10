import { IStore } from "./store"
import { IProduto } from "./product"


export interface ICategory extends ICategoreCreate {
    id: string
    createdAt: Date
    isActive: boolean
    
    store?: IStore
    products?:IProduto
}

export interface ICategoreCreate{
    name: string
    storeId: string
}