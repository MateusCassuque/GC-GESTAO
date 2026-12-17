'use client'

import { useEffect, useMemo, useRef } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeft, PackageSearch } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoLoading, ShowImage } from '@/components/layout'
import { useStock, useUserStore } from '@/store'
import { useStockMovement } from '@/store/stock/useStockModal'
import { useImage } from '@/components/shared/useImage'
import StockMovementModal from '../components/StockMovementModal'
import { ProductHeader } from './components/product-header'
import { ProductStats } from './components/product-stats'
import { ProductGallery } from './components/product-gallery'
import { ProductLots } from './components/product-lots'
import { ProductHistory } from './components/product-history'
import { ProductDetails } from './components/product-details'
import { ProductHealth } from './components/product-health'
import { ProductDeliveries } from './components/product-deliveries'
import { ProductReviews } from './components/product-reviews'
import { computeProductMetrics } from './components/product-metrics'

export default function ProductIdPage() {
    const { pId } = useParams()
    const productId = pId?.toString() || ''

    const { currentProduct, loading, getProduct } = useStock()
    const { currentUser } = useUserStore()
    const { OpenModal, open: modalOpen } = useStockMovement()
    const { OpenImage } = useImage()

    const wasModalOpen = useRef(modalOpen)

    useEffect(() => {
        if (!productId) return
        getProduct(productId)
    }, [productId, currentUser, getProduct])

    // Actualiza os dados do produto sempre que o modal (editar, ajustar, imagens) fecha.
    useEffect(() => {
        if (wasModalOpen.current && !modalOpen && productId) {
            getProduct(productId)
        }
        wasModalOpen.current = modalOpen
    }, [modalOpen, productId, getProduct])

    const metrics = useMemo(
        () => (currentProduct ? computeProductMetrics(currentProduct) : null),
        [currentProduct]
    )

    const isCurrentProduct =
        Boolean(currentProduct) && currentProduct?.id === productId

    if (loading && !isCurrentProduct) return <LogoLoading />

    if (!currentProduct || !isCurrentProduct || !metrics) {
        return (
            <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground ring-1 ring-border">
                    <PackageSearch className="size-6" />
                </span>
                <h1 className="mt-4 text-xl font-semibold tracking-tight">
                    Produto não encontrado
                </h1>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Não foi possível carregar os dados deste produto. Ele pode ter sido
                    removido ou o endereço está incorrecto.
                </p>
                <Button asChild variant="outline" className="mt-5">
                    <Link href="/products">
                        <ArrowLeft className="size-4" />
                        Voltar aos produtos
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="mx-auto max-w-6xl space-y-5 pb-10">
            <ProductHeader
                product={currentProduct}
                lotsCount={metrics.lotsCount}
                onEdit={() => OpenModal('EDIT', [], currentProduct)}
                onAdjust={() => OpenModal('AJUST', [], currentProduct)}
                onImages={() => OpenModal('IMAGE', [], currentProduct)}
                onOpenImage={(url, legend) => OpenImage(url, legend)}
            />

            <ProductStats product={currentProduct} metrics={metrics} />

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="min-w-0 space-y-5">
                    <ProductGallery
                        product={currentProduct}
                        onImages={() => OpenModal('IMAGE', [], currentProduct)}
                        onOpenImage={(url, legend) => OpenImage(url, legend)}
                    />
                    <ProductLots product={currentProduct} />
                    <ProductHistory metrics={metrics} />
                    <ProductReviews
                        product={currentProduct}
                        averageRating={metrics.averageRating}
                    />
                </div>

                <aside className="min-w-0 space-y-5">
                    <ProductDetails
                        product={currentProduct}
                        lotsCount={metrics.lotsCount}
                    />
                    <ProductHealth product={currentProduct} metrics={metrics} />
                    <ProductDeliveries metrics={metrics} />
                </aside>
            </div>

            <StockMovementModal />
            <ShowImage />
        </div>
    )
}
