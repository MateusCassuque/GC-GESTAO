
import { NextResponse } from 'next/server'
import { assignStockToDeliveryMan } from '@/db/stock/assignStockToDeliveryMan'
import { getDeliveryStock } from '@/db/stock/getDeliveryManStock'


export async function POST(req: Request,) {
    const { deliveryManId, productId, quantity } = await req.json()

    const stock = await assignStockToDeliveryMan({ deliveryManId, productId, quantity })

    if (stock instanceof Error) {
        return NextResponse.json({ error: 'Erro ao registar stock' })
    }

    return NextResponse.json(stock)
}

export async function GET(req: Request) {
    try {
        // const { storeId } = await req.json()

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await getDeliveryStock(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}




