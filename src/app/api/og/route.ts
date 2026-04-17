import { ImageResponse } from '@vercel/og'
import { GetProductIdOG } from '@/db'
import { ImageOg } from './components/Images'

// export const runtime = 'edge'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const productId = searchParams.get('productId')

    if (!productId) {
        return new Response('ProdutoId não encontrado', { status: 404 })
    }

    const product = await GetProductIdOG(productId)
    console.log(product)
    if (!product.data) {
        return new Response('Produto não encontrado', { status: 404 })
    }

    return new ImageResponse(
        ImageOg({ product: product.data }),
        {
            width: 1200,
            height: 630
        }
    )
}