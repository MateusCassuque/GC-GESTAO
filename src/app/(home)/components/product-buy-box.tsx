"use client"

import { Button } from "@/components/ui/button"
import { IProduto } from "@/types"
import StockInfo from "./stockInfo"
import Rating from "./product-rating"
import { ShoppingBag, ShoppingCart } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { useOrderModal } from "@/store/orderModalStore"


export default function ProductBuyBox({ product }: { product: IProduto }) {
    const { openCreateModal } = useOrderModal()

    return (

        <div className="sticky not-sm:border-none sm:mx-1 top-24 space-y-6 border sm:p-6 rounded-xl">

            <h1 className="sm:text-2xl text-xl font-bold">
                {product.name}
            </h1>

            <Rating rating={4.5} />

            <p className="sm:text-3xl text-2xl font-bold text-primary">
                {formatCurrency(product.price)}
            </p>

            <StockInfo stock={product.stock} />

            <div className="flex items-center gap-4">
                {/* <Button size="sm" variant="outline">
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Add no Carrinho
                </Button> */}

                <Button size="lg" onClick={(c) => {
                    c.stopPropagation()
                    c.preventDefault()
                    openCreateModal()
                }}>
                    Comprar Agora
                    <ShoppingBag />
                </Button>
            </div>

            {product.description && (
                <p className="text-sm ">
                    {`${product.description}`}
                </p>
            )}

            {product?.lots?.map((lot) => (
                <>
                    {lot.variante?.map((value: any) => (
                        <p className="text-sm text-muted-foreground">
                            {`${value}`}
                        </p>
                    ))}
                </>
            ))}

        </div>

    )
}