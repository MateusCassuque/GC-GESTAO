
import { NextResponse } from 'next/server'
import { createProduct, getDeliverys, listProducts } from '@/db'


// export async function POST(req: Request,) {
//     const { name, price, stock, categoryId, storeId } = await req.json()

//     const store = await createProduct({ name, price, stock, categoryId, storeId })

//     if (store instanceof Error) {
//         return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
//     }
//     return NextResponse.json(store)
// }

export async function GET(req: Request) {
    try {
        // const { storeId } = await req.json()

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await getDeliverys(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}