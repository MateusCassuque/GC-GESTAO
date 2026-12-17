
import { NextResponse } from 'next/server'
import { createProduct, listProducts } from '@/db'


export async function POST(req: Request,) {
    const {
        name,
        price,
        stock,
        categoryId,
        description,
        storeId,
        middleStock,
        slowStock,
        variante,
        categoryName,
        cost,
        expiryAt,
        type,
        size,
        color
    } = await req.json()

    const store = await createProduct({
        name,
        price,
        stock,
        categoryId,
        storeId,
        middleStock,
        slowStock,
        categoryName,
        cost,
        variante,
        expiryAt,
        description,
        type,
        size,
        color
    })

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {
        // const { storeId } = await req.json()

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await listProducts(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}