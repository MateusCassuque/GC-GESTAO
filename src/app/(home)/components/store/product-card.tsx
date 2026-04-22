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
    isMoble?: boolean
}

export default function ProductCard({ product, isMoble }: props) {
    const { tenant, setTenant } = useStore()

    useEffect(() => {
        setTenant()
    }, [setTenant])

    return (

        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
        >

            <Card className="p-1 hover:shadow-xl transition border-none shadow-none not-sm:h-52 bg-transparent">

                <Link href={`/store/products/${product.id}`} target="_blank">
                    <div className="relative">
                        <img
                            className="w-full sm:h-56 object-cover rounded-2xl shadow hover:shadow-none"
                            src={product.productImages?.length ? product.productImages[0].url
                                : product.store?.logo || tenant === 'store' || tenant === 'local' ? '/images/tudoAqui.png'
                                    : '/placeholder.png'}
                        />
                        {true && (
                            <span className="absolute top-0 left-2 bg-red-500 text-white text-xs px-1 py-1 rounded">
                                -{15}%
                            </span>
                        )}
                    </div>
                </Link>

                <div className="space-y-1 px-2">

                    <h3 className="sm:text-sm text-xs font-medium text-muted-foreground line-clamp-2">
                        {product.name.substring(0,39)}
                    </h3>

                    {/* <div className="flex items-center gap-1 text-yellow-500">

                        <Star className="h-4 w-4" />

                        <span className="text-xs">
                            {4.5}
                        </span>

                    </div> */}

                    <p className="sm:text-lg text-sm font-bold text-primary">
                        {formatCurrency(product.price)}
                    </p>

                </div>

                {/* <Button asChild size="lg" className="w-full" onClick={(c) => {
                    c.stopPropagation()
                    // c.preventDefault()
                    // openCreateModal()
                }}>
                    <Link href={`/store/products/${product.id}`}>
                        Ver Produto
                        <ShoppingBag />
                    </Link>
                </Button> */}

            </Card>

        </motion.div>
    )
}