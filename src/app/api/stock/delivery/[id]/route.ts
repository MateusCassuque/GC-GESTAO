
import { NextResponse } from 'next/server'
import { assignStockToDeliveryMan } from '@/db/stock/assignStockToDeliveryMan'
import { getDeliveryManStock, getDeliveryStock } from '@/db/stock/getDeliveryManStock'
import { transferDeliveryStock } from '@/db/stock/transferDeliveryStock'
import { returnDeliveryStock } from '@/db/stock/returnStockFromDelivery'


export async function PATCH(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    const { deliveryManId, quantity } = await req.json()

    const stock = await transferDeliveryStock(id, deliveryManId, quantity)

    if (stock instanceof Error) {
        return NextResponse.json({ error: 'Erro ao registar stock' })
    }

    return NextResponse.json(stock)
}

export async function DELETE(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    const { searchParams } = new URL(req.url)

    const quantity = searchParams.get('quantity') as string

    const stock = await returnDeliveryStock(id, parseInt(quantity))

    if (stock instanceof Error) {
        return NextResponse.json({ error: 'Erro ao registar stock' })
    }

    return NextResponse.json(stock)
}

export async function GET(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }

        const stores = await getDeliveryManStock(id)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}