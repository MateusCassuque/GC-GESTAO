import { IProduto } from "./product"

export interface IProductImagetore {
  url: string
  productId: string
  fileId: string | null
}


export interface IProductImage extends IProductImagetore {
  id: string
  product: IProduto
  position: number
}
