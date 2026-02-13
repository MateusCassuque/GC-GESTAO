
import { NextResponse } from 'next/server'
import { createOrder, listStoreOrders } from '@/db'


export async function POST(req: Request,) {
    const { items, customerId,  storeId } = await req.json()

    const store = await createOrder({ items, customerId, storeId })

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {
        const { storeId } = await req.json()
        const stores = await listStoreOrders(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}