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
    const { setTenant } = useStore()

    useEffect(() => {
        setTenant()
    }, [setTenant])

    return (

        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
        >

            <Card className="group gap-3 overflow-hidden rounded-2xl border border-border/70 bg-card/70 p-2 shadow-[0_22px_55px_-34px_rgba(0,0,0,0.35)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card dark:border-white/[0.07] dark:bg-white/[0.03] dark:shadow-[0_22px_55px_-34px_rgba(0,0,0,0.95)] dark:hover:border-sky-400/35 dark:hover:bg-white/[0.05] not-sm:h-56">

                <Link href={`/store/products/${product.id}`} target="_blank">
                    <div className="relative overflow-hidden rounded-xl">
                        <img
                            className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.04] not-sm:h-36"
                            src={product.productImages?.length ? product.productImages[0].url
                                : product.store?.logo || '/images/kshop-mark.png'}
                        />
                        {true && (
                            <span className="absolute left-2 top-2 rounded-md bg-orange-500 px-1.5 py-1 text-[11px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(255,122,0,0.9)]">
                                -{15}%
                            </span>
                        )}
                    </div>
                </Link>

                <div className="space-y-1 px-2">

                    <h3 className="sm:text-sm text-xs font-medium text-muted-foreground line-clamp-2">
                        {product.name.substring(0, 39)}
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