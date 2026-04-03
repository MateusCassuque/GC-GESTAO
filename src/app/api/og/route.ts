import { ImageResponse } from '@vercel/og'
import { prisma } from '@/lib/prisma'
import { ImageOg } from './components/Images'

export const runtime = 'edge'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const productId = searchParams.get('productId')
    if (!productId) return new Response('Produto não encontrado', { status: 404 })

    const product = await prisma.product.findUnique({
        where: { id: productId }, include: { productImages: true }
    })
    if (!product) return new Response('Produto não encontrado', { status: 404 })

    return new ImageResponse(ImageOg as any, { width: 1200, height: 630 })
}
