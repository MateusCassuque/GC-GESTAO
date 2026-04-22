import { NextResponse } from 'next/server'
import { createReview } from '@/db/stock/review'


export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { rating, comment, userId, productId, userName, orderId } = body

        const order = await createReview({ rating, comment, userId, productId, userName, orderId })

        return NextResponse.json(order)
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao criar pedido' }, { status: 500 })
    }
}