import { NextResponse } from 'next/server'
import { createCategory, listCategories } from '@/db/stock/category'


export async function POST(req: Request,) {
    const { name, storeId } = await req.json()

    const store = await createCategory(storeId, name)

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar Categória', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {
        const { storeId } = await req.json()
        const stores = await listCategories(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}