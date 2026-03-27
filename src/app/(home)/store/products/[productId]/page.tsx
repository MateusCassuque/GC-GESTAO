'use client'

import ProductGallery from "@/app/(home)/components/product-gallery"
import ProductInfo from "@/app/(home)/components/product-buy-box"
import { LogoLoading } from "@/components/layout"
import { useMarketplace } from "@/store/store/useMarktplace"
import { useParams } from "next/navigation"
import { useEffect } from "react"
import ProductBuyBox from "@/app/(home)/components/product-buy-box"
import ProductReviews from "@/app/(home)/components/product-reviews"
import RelatedProducts from "@/app/(home)/components/related-products"


export default function ProductDetails() {
    const { productId } = useParams()
    const { loading, currentProduct, relacionados, fetchProduct } = useMarketplace()


    useEffect(() => {
        fetchProduct(productId?.toString() || '')
    }, [productId])

    if (loading) return <LogoLoading />


    if (!currentProduct?.id) return <div className="flex h-screen w-full items-center justify-center">
        {JSON.stringify(currentProduct)}
        <p>Produto não encontrado </p>
    </div>

    return (

        <div className="sm:container mx-auto py-10 space-y-16">

            <div className="flex flex-2 not-sm:grid gap-10">

                {currentProduct.productImages?.length ? <ProductGallery images={currentProduct.productImages} />
                    : null}

                <div className="mx-auto">
                    <ProductBuyBox product={currentProduct} />
                </div>
            </div>

            <div className="mx-2">
                <ProductReviews reviews={[
                    { rating: 3, comment: 'Bom produto', id: 'dsas2531s' },
                    { rating: 2, comment: 'Demorou a chegar', id: '52352f' },
                    { rating: 5, comment: 'Produto bom de mais', id: '457fg' }
                ]} />
            </div>

            <RelatedProducts products={relacionados} />

        </div>

    )
}