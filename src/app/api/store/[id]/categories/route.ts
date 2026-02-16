import { NextResponse } from 'next/server'
import { createCategory, listCategories } from '@/db/stock/category'



export async function GET(req: Request, context: any) {
    const { id: storeId } = await context.params as { id: string }
    try {
        const stores = await listCategories(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}