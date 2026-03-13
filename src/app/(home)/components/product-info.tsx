"use client"

import { Button } from "@/components/ui/button"
import { IProduto } from "@/types"
import { ShoppingCart } from "lucide-react"

export default function ProductInfo({product}:{ product: IProduto }) {
    return (
        <div className="space-y-6">

            <h1 className="text-3xl font-bold">
                {product.name}
            </h1>

            <p className="text-2xl font-bold text-primary">
                {product.price} Kz
            </p>

            <p className="text-muted-foreground">
                {product.categoryName}
            </p>

            <Button size="lg">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Adicionar ao Carrinho
            </Button>

            <Button variant="outline" size="lg">
                Comprar Agora
            </Button>

        </div>
    )
}