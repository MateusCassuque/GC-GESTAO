'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, PackageSearch, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ShowImage } from '@/components/layout'
import { useStock, useStore, useUserStore } from '@/store'
import { useStockMovement } from '@/store/stock/useStockModal'
import { useImage } from '@/components/shared/useImage'
import { cn } from '@/lib/utils'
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
import { ProductDetailSkeleton } from './components/product-skeleton'
import { computeProductMetrics } from './components/product-metrics'
import { ProductViabilityModal } from '../components/product-viability-modal'

export default function ProductIdPage() {
    const params = useParams() as { pId?: string | string[] }
    const productId = Array.isArray(params?.pId)
        ? params.pId[0] || ''
        : params?.pId?.toString() || ''

    const {
        currentProduct,
        loading,
        productLoading,
        productError,
        activeProductId,
        getProduct,
        toggleActive,
    } = useStock()
    const { currentStore } = useStore()
    const { currentUser } = useUserStore()
    const { OpenModal, open: modalOpen } = useStockMovement()
    const { OpenImage } = useImage()

    const [refreshing, setRefreshing] = useState(false)
    const [togglingActive, setTogglingActive] = useState(false)
    const [viabilityOpen, setViabilityOpen] = useState(false)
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
    const isResolvingCurrent = loading || productLoading
    const isInitialLoading =
        activeProductId !== productId || (!isCurrentProduct && isResolvingCurrent)

    const handleRefresh = useCallback(async () => {
        if (!productId) return
        setRefreshing(true)
        try {
            await getProduct(productId)
        } finally {
            setRefreshing(false)
        }
    }, [productId, getProduct])

    const handleToggleActive = useCallback(async () => {
        if (!currentProduct || togglingActive) return
        const confirmed = window.confirm(
            `Tem certeza que deseja ${currentProduct.isActive ? 'desactivar' : 'activar'} este produto?`
        )
        if (!confirmed) return

        setTogglingActive(true)
        try {
            await toggleActive(currentProduct.id)
            await getProduct(currentProduct.id)
        } finally {
            setTogglingActive(false)
        }
    }, [currentProduct, togglingActive, toggleActive, getProduct])

    if (isInitialLoading) return <ProductDetailSkeleton />

    if (!currentProduct || !isCurrentProduct || !metrics) {
        return (
            <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="surface w-full rounded-2xl p-8"
                >
                    <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground ring-1 ring-border">
                        <PackageSearch className="size-6" />
                    </span>
                    <h1 className="mt-4 text-lg font-semibold tracking-tight">
                        Produto não encontrado
                    </h1>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {productError ||
                            'Não foi possível carregar os dados deste produto. Ele pode ter sido removido ou o endereço está incorrecto.'}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                        <Button asChild variant="outline">
                            <Link href="/products">
                                <ArrowLeft className="size-4" />
                                Voltar aos produtos
                            </Link>
                        </Button>
                        <Button
                            type="button"
                            onClick={handleRefresh}
                            disabled={refreshing || loading}
                        >
                            <RefreshCw
                                className={cn(
                                    'size-4',
                                    (refreshing || loading) && 'animate-spin'
                                )}
                            />
                            Tentar novamente
                        </Button>
                    </div>
                </motion.div>
            </div>
        )
    }

    const storefrontHref =
        currentStore?.slug && currentProduct.isActive
            ? `/store/products/${currentProduct.id}`
            : null

    const isUpdating = productLoading || refreshing

    return (
        <div className="mx-auto max-w-6xl space-y-5 pb-10">
            <ProductHeader
                product={currentProduct}
                lotsCount={metrics.lotsCount}
                storefrontHref={storefrontHref}
                refreshing={refreshing}
                togglingActive={togglingActive}
                onRefresh={handleRefresh}
                onToggleActive={handleToggleActive}
                onEdit={() => OpenModal('EDIT', [], currentProduct)}
                onAdjust={() => OpenModal('AJUST', [], currentProduct)}
                onImages={() => OpenModal('IMAGE', [], currentProduct)}
                onViability={() => setViabilityOpen(true)}
                onOpenImage={(url, legend) => OpenImage(url, legend)}
            />

            <ProductStats product={currentProduct} metrics={metrics} />

            <div
                className={cn(
                    'grid gap-5 transition-opacity duration-200 xl:grid-cols-[minmax(0,1fr)_340px]',
                    isUpdating && !refreshing && 'opacity-90'
                )}
            >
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
                        metrics={metrics}
                    />
                    <ProductHealth product={currentProduct} metrics={metrics} />
                    <ProductDeliveries metrics={metrics} />
                </aside>
            </div>

            <StockMovementModal />
            <ProductViabilityModal
                open={viabilityOpen}
                onOpenChange={setViabilityOpen}
                product={currentProduct}
                metrics={metrics}
            />
            <ShowImage />
        </div>
    )
}
