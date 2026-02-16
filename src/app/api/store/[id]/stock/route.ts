
import { NextResponse } from 'next/server'
import { createProduct, listProducts } from '@/db'


export async function GET(req: Request, context: any) {
    const { id: storeId } = await context.params as { id: string }

    try {
        const stores = await listProducts(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}