
// import { NextResponse } from 'next/server'
// import { createOrder, listStoreOrders } from '@/db'


// export async function POST(req: Request,) {
//     const { items, customerId,  storeId } = await req.json()

//     const store = await createOrder({ items, customerId, storeId })

//     if (store instanceof Error) {
//         return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
//     }
//     return NextResponse.json(store)
// }

// export async function GET(req: Request) {
//     try {
//         const { storeId } = await req.json()
//         const stores = await listStoreOrders(storeId)
//         return NextResponse.json(stores)
//     } catch (err: any) {
//         return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
//     }
// }

// app/api/orders/route.ts
import { createOrder, getOrders } from '@/db'
import { auth } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

// GET /api/orders - Listar pedidos com paginação e filtros
export async function GET(request: NextRequest) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json(
                { error: 'Não autorizado' },
                { status: 401 }
            )
        }

        const searchParams = request.nextUrl.searchParams
        const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined
        const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined
        const storeId = searchParams.get('storeId') || undefined
        const customerId = searchParams.get('customerId') || undefined
        const status = searchParams.get('status') || undefined

        const result = await getOrders({
            storeId,
            customerId,
            status: status as any,
            page,
            pageSize,
        })

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            )
        }

        return NextResponse.json(result)
    } catch (error) {
        console.error('Erro na API GET /orders:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}

// POST /api/orders - Criar novo pedido
export async function POST(request: NextRequest) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json(
                { error: 'Não autorizado' },
                { status: 401 }
            )
        }

        const body = await request.json()
        const result = await createOrder(body)

        if (!result.success) {
            return NextResponse.json(
                { error: result.error, details: result.details },
                { status: 400 }
            )
        }

        return NextResponse.json(result, { status: 201 })
    } catch (error) {
        console.error('Erro na API POST /orders:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}