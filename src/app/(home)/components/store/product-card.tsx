"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Star } from "lucide-react"
import { IProduto } from "@/types"
import { formatCurrency } from "@/lib/utils"
import { useStore } from "@/store"
import { useEffect } from "react"

interface props {
    product: IProduto
}

export default function ProductCard({ product }: props) {
    const { tenant, setTenant } = useStore()

    useEffect(() => {
        setTenant()
    }, [setTenant])

    return (

        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
        >

            <Card className="p-3 hover:shadow-xl transition">

                <Link href={`/store/products/${product.id}`}>

                    <div className="relative">

                        <img
                            className="w-full h-56 object-cover rounded-lg"
                            src={product.productImages?.length ? product.productImages[0].url
                                : product.store?.logo || tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png'
                                    : '/placeholder.png'}
                        />



                        {true && (
                            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                -{15}%
                            </span>
                        )}

                    </div>

                </Link>

                <div className="mt-3 space-y-1">

                    <h3 className="text-sm font-medium line-clamp-2">
                        {product.name}
                    </h3>

                    <div className="flex items-center gap-1 text-yellow-500">

                        <Star className="h-4 w-4" />

                        <span className="text-xs">
                            {4.5}
                        </span>

                    </div>

                    <p className="text-lg font-bold text-primary">
                        {formatCurrency(product.price)}
                    </p>

                </div>

                <Button asChild size="lg" className="w-full" onClick={(c) => {
                    c.stopPropagation()
                    // c.preventDefault()
                    // openCreateModal()
                }}>
                    <Link href={`/store/products/${product.id}`}>
                        Ver Produto
                        <ShoppingBag />
                    </Link>
                </Button>

            </Card>

        </motion.div>
    )
}