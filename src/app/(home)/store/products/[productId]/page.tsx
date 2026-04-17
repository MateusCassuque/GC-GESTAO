
import ProductDetailsOG from "@/lib/getProductOG"
import Head from "next/head"
import { formatCurrency } from "@/lib/utils"
import { useMarketplace } from "@/store"
import { prisma } from "@/lib/prisma"

export const metadata = {
    title: '',
    description: '',
}

export default async function ProductDetailsPage({ params }: { params: Promise<{ productId: string }> }) {
    const { productId } = await params
    const product = await prisma.product.findUnique({ where: { id: productId }, include: { productImages: true } })

    if (!product) return null

    // const baseUrl = window.location.host.split('/')
    // ${ baseUrl[0]?.startsWith('localhost:3000') ? 'http://' : 'https://' }${ baseUrl[0] }
    // ${ baseUrl[0]?.startsWith('localhost:3000') ? 'http://' : 'https://' }${ baseUrl[0]}

    const url = `https://tudo-aqui.shop/produto/${product.id}`
    const image = product.productImages[0]?.url || '/images/tudoAqui.png'
    //  `https://tudo-aqui.shop/api/og?productId=${product.id}`

    const og = {
        title: `${product.name}${true ? ' - Promoção🔥' : ''} - ${formatCurrency(product.price || 0)}`,
        description: `${product.description || ''} ${product.stock > 0 ? 'Em estoque!' : 'Esgotado!'}`,
        url,
        image,
        price: product.price || 0,
        currency: 'AOA',
        availability: product.stock > 0 ? 'in stock' : 'out of stock',
        product
    }


    return (
        <>
            {/* Open Graph + SEO */}
            <head>
                <title>{og.title}</title>
                <meta property="og:type" content="product" />
                <meta property="og:title" content={og.title} />
                <meta property="og:description" content={og.description} />
                <meta property="og:image" content={og.image} />
                <meta property="og:image:alt" content={product.name} />
                <meta property="og:url" content={og.url} />
                <meta property="og:site_name" content="Tudo Aqui" />
                <meta property="product:price:amount" content={formatCurrency(og.price || 0)} />
                <meta property="product:price:currency" content={og.currency} />
                <meta property="product:availability" content={og.availability} />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={og.title} />
                <meta name="twitter:description" content={og.description} />
                <meta name="twitter:image" content={og.image} />
            </head>

            <ProductDetailsOG id={productId} />
        </>
    )
}