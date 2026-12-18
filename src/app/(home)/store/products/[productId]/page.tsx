import type { Metadata } from 'next'
import { cache } from 'react'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import ProductDetailsOG from "@/lib/getProductOG"
import { formatCurrency } from "@/lib/utils"
import { prisma } from "@/lib/prisma"

const getProductForPage = cache(async (productId: string) =>
    prisma.product.findUnique({
        where: { id: productId },
        include: {
            productImages: { orderBy: { position: 'asc' } },
            store: { select: { name: true, slug: true, logo: true } },
        },
    })
)

function cleanDescription(value: string | null | undefined) {
    if (!value) return ''
    return value
        .replace(/[#*_`>]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ productId: string }>
}): Promise<Metadata> {
    const { productId } = await params
    const product = await getProductForPage(productId)

    if (!product) {
        return {
            title: 'Produto não encontrado',
            description: 'O produto que procura não está disponível na KShop.',
        }
    }

    const host = (await headers()).get('host') || 'tudo-aqui.shop'
    const protocol = host.includes('localhost') || host.startsWith('127.') ? 'http' : 'https'
    const origin = `${protocol}://${host}`
    const image = product.productImages[0]?.url || `${origin}/images/kshop-mark.png`
    const priceLabel = formatCurrency(product.price || 0)
    const title = `${product.name} — ${priceLabel}`
    const description =
        cleanDescription(product.description).slice(0, 160) ||
        `Compre ${product.name} na ${product.store?.name || 'KShop'}. ${product.stock > 0 ? 'Disponível em stock.' : 'Actualmente esgotado.'}`
    const url = `${origin}/store/products/${product.id}`

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type: 'website',
            locale: 'pt_AO',
            siteName: product.store?.name || 'KShop',
            title,
            description,
            url,
            images: [{ url: image, alt: product.name }],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
        other: {
            'product:price:amount': String(product.price ?? 0),
            'product:price:currency': 'AOA',
            'product:availability': product.stock > 0 ? 'in stock' : 'out of stock',
        },
    }
}

export default async function ProductDetailsPage({
    params,
}: {
    params: Promise<{ productId: string }>
}) {
    const { productId } = await params
    const product = await prisma.product.findUnique({
        where: { id: productId },
        select: { id: true },
    })

    if (!product) notFound()

    return <ProductDetailsOG id={productId} />
}
