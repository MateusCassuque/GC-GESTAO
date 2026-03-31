import { ImageResponse } from '@vercel/og'
import { prisma } from '@/lib/prisma'

export const runtime = 'edge'

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url)
    const productId = searchParams.get('productId')
    if (!productId) return new Response('Produto não encontrado', { status: 404 })

    const product = await prisma.product.findUnique({
        where: { id: productId }
    })
    if (!product) return new Response('Produto não encontrado', { status: 404 })

    return new ImageResponse(
        (
            <div
        style= {{
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: product.onSale ? '#ff4d4f' : '#fff',
        color: product.onSale ? '#fff' : '#000',
        fontSize: 60,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: '40px',
        boxSizing: 'border-box',
        position: 'relative'
    }}
      >
    <img
          src={ product.imageUrl }
width = { 400}
height = { 400}
style = {{ objectFit: 'contain', marginBottom: '20px' }}
        />
{ product.name }
<span style={ { fontSize: 50, marginTop: '20px' } }>
    ${ product.price } { product.onSale ? '🔥 Promoção!' : '' }
</span>

{
    product.onSale && (
        <div
            style={
        {
            position: 'absolute',
                top: 40,
                    right: 40,
                        backgroundColor: '#fff',
                            color: '#ff4d4f',
                                padding: '10px 20px',
                                    fontSize: 36,
                                        fontWeight: 'bold',
                                            borderRadius: 20,
                                                boxShadow: '0 0 10px rgba(0,0,0,0.3)'
        }
    }
          >
        { product.discount ? `${product.discount}% OFF` : 'OFERTA!' }
        </div>
        )
}
</div>
    ),
{ width: 1200, height: 630 }
  )
}