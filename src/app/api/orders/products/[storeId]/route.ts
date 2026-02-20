// app/api/orders/products/[storeId]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/db'
import { auth } from '@/lib/auth'

interface RouteParams {
    params: {
        storeId: string
    }
}

// GET /api/orders/products/[storeId] - Buscar produtos de uma loja
export async function GET(request: NextRequest, context:any) {
    try {
        const session = await auth()

        if (!session) {
            return NextResponse.json(
                { error: 'Não autorizado' },
                { status: 401 }
            )
        }
        const { storeId } = await context.params as { storeId: string }
        const result = await getProducts(storeId)
        
        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 400 }
            )
        }

        return NextResponse.json(result)
    } catch (error) {
        console.error('Erro na API GET /orders/products/[storeId]:', error)
        return NextResponse.json(
            { error: 'Erro interno do servidor' },
            { status: 500 }
        )
    }
}