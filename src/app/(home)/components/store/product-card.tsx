'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ImageOff, ShoppingBag } from 'lucide-react'
import { IProduto } from '@/types'
import { formatCurrency, cn } from '@/lib/utils'
import { useOrderModal } from '@/store/orderModalStore'

interface props {
    product: IProduto
    isMoble?: boolean
}

export default function ProductCard({ product }: props) {
    const { openBuyModal } = useOrderModal()

    const image = product.productImages?.[0]?.url || product.store?.logo || null
    const price = product.price ?? 0
    const stock = product.stock ?? 0
    const categoryName = product.category?.name || product.categoryName || null
    const hasAvailableLot = (product.lots || []).some(lot => (lot.quantity || 0) > 0)
    const canQuickBuy = stock > 0 && hasAvailableLot
    const isLowStock = stock > 0 && stock <= 5
    const isOutOfStock = stock <= 0

    const handleQuickBuy = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault()
        event.stopPropagation()
        openBuyModal('', product)
    }

    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="h-full"
        >
            <Card
                className={cn(
                    'group relative flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-0',
                    'shadow-[0_18px_45px_-30px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-300',
                    'hover:border-primary/40 hover:bg-card hover:shadow-[0_24px_55px_-28px_rgba(0,0,0,0.55)]',
                    'dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-sky-400/35 dark:hover:bg-white/[0.055]'
                )}
            >
                <Link
                    href={`/store/products/${product.id}`}
                    className="relative block overflow-hidden bg-muted/40"
                    aria-label={`Ver ${product.name}`}
                >
                    <div className="relative aspect-square w-full overflow-hidden">
                        {image ? (
                            <img
                                src={image}
                                alt={product.name}
                                loading="lazy"
                                className="size-full object-cover transition duration-500 group-hover:scale-[1.05]"
                            />
                        ) : (
                            <div className="flex size-full items-center justify-center text-muted-foreground">
                                <ImageOff className="size-8 opacity-50" />
                            </div>
                        )}

                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70"
                        />
                    </div>

                    <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-2">
                        {categoryName ? (
                            <span className="max-w-[65%] truncate rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-foreground/85 backdrop-blur">
                                {categoryName}
                            </span>
                        ) : <span />}

                        {isOutOfStock ? (
                            <span className="shrink-0 rounded-full bg-destructive px-2 py-0.5 text-[10px] font-semibold text-white">
                                Esgotado
                            </span>
                        ) : isLowStock ? (
                            <span className="shrink-0 rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(245,158,11,0.9)]">
                                Últimas {stock}
                            </span>
                        ) : null}
                    </div>
                </Link>

                <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
                    <Link
                        href={`/store/products/${product.id}`}
                        className="line-clamp-2 text-sm font-medium leading-snug text-foreground/90 transition-colors hover:text-primary"
                    >
                        {product.name}
                    </Link>

                    <div className="mt-auto flex items-end justify-between gap-2 pt-1">
                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                                Preço
                            </p>
                            <p className="truncate text-base font-bold tracking-tight text-primary tabular-nums sm:text-lg">
                                {formatCurrency(price)}
                            </p>
                        </div>

                        {canQuickBuy ? (
                            <Button
                                type="button"
                                size="icon"
                                className="size-9 shrink-0 rounded-xl"
                                aria-label={`Comprar ${product.name}`}
                                title="Comprar agora"
                                onClick={handleQuickBuy}
                            >
                                <ShoppingBag className="size-4" />
                            </Button>
                        ) : null}
                    </div>
                </div>
            </Card>
        </motion.div>
    )
}
