'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { ArrowLeft, PackageSearch, RefreshCw } from 'lucide-react'
import ProductGallery from "@/app/(home)/components/store/product-gallery"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useMarketplace } from "@/store/store/useMarktplace"
import ProductBuyBox from "@/app/(home)/components/store/product-buy-box"
import ProductReviews from "@/app/(home)/components/store/product-reviews"
import RelatedProducts from "@/app/(home)/components/store/related-products"


function ProductDetailsSkeleton() {
    return (
        <div className="container mx-auto space-y-8 px-4 py-8 sm:py-10">
            <Skeleton className="h-4 w-36" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-12">
                <Skeleton className="aspect-square w-full rounded-3xl" />
                <div className="space-y-4">
                    <Skeleton className="h-5 w-24 rounded-full" />
                    <Skeleton className="h-9 w-3/4" />
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-10 w-48" />
                    <Skeleton className="h-12 w-full rounded-xl" />
                    <Skeleton className="h-28 w-full rounded-xl" />
                </div>
            </div>
        </div>
    )
}


export default function ProductDetailsOG({ id }: { id: string }) {
    const { loading, currentProduct, activeProductId, relacionados, fetchProduct } = useMarketplace()

    useEffect(() => {
        if (!id) return
        fetchProduct(id)
    }, [id, fetchProduct])

    if (!id) return null

    const isResolvedForCurrentId =
        activeProductId === id && (Boolean(currentProduct?.id) || !loading)

    if (!isResolvedForCurrentId) return <ProductDetailsSkeleton />

    if (!currentProduct?.id) {
        return (
            <div className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-4">
                <div
                    aria-hidden
                    className="brand-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_40%,black_20%,transparent_100%)]"
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-sky-500/15 blur-[120px]"
                />

                <div className="relative flex max-w-md flex-col items-center text-center">
                    <span className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
                        <PackageSearch className="size-7" />
                    </span>
                    <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                        Produto não encontrado
                    </h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        O produto que procura não existe ou já não está disponível.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                        <Button asChild className="rounded-xl">
                            <Link href="/store/products">Explorar produtos</Link>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            className="rounded-xl"
                            onClick={() => fetchProduct(id)}
                        >
                            <RefreshCw className="size-4" />
                            Tentar novamente
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    const backHref = currentProduct.store?.slug
        ? `/store/${currentProduct.store.slug}`
        : '/store/products'

    const storeName = currentProduct.store?.name

    return (
        <div className="container mx-auto space-y-14 px-4 py-6 pb-16 sm:py-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={backHref}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                    <ArrowLeft className="size-4" />
                    {storeName ? `Voltar para ${storeName}` : 'Voltar aos produtos'}
                </Link>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
                <ProductGallery images={currentProduct.productImages ?? []} />
                <ProductBuyBox product={currentProduct} />
            </div>

            <ProductReviews reviews={currentProduct.reviews ?? []} />

            {relacionados.length > 0 ? <RelatedProducts products={relacionados} /> : null}
        </div>
    )
}
