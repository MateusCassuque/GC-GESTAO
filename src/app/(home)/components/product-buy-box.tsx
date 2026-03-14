"use client"

import { Button } from "@/components/ui/button"
import { IProduto } from "@/types"
import StockInfo from "./stockInfo"
import Rating from "./product-rating"
import { ShoppingBag, ShoppingCart } from "lucide-react"
import { formatCurrency } from "@/lib/utils"

export default function ProductBuyBox({ product }: { product: IProduto }) {

    return (

        <div className="sticky mx-1 top-24 space-y-6 border p-6 rounded-xl">

            <h1 className="text-2xl font-bold">
                {product.name}
            </h1>

            <Rating rating={4.5} />

            <p className="text-3xl font-bold text-primary">
                {formatCurrency(product.price)}
            </p>

            <StockInfo stock={product.stock} />

            {/* <div className="flex items-center gap-4">
                <Button size="sm" variant="outline">
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Adicionar ao Carrinho
                </Button>

                <Button size="sm">
                    Comprar Agora
                    <ShoppingBag />
                </Button>
            </div> */}

            <p className="text-sm text-muted-foreground">
                {product.color}
            </p>

        </div>

    )
}