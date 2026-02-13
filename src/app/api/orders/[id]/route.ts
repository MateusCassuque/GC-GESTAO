
import { NextRequest, NextResponse } from 'next/server'
import { cancelOrder, confirmOrderDelivery, getOrderById } from '@/db'


export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    const { storeId } = await req.json()

    if (!id || JSON.stringify(storeId)) {
        return NextResponse.json({ error: { message: 'IDs não fornecido', status: 400 } })
    }
    const store = await getOrderById(id, storeId)

    if (!store || store instanceof Error) {
        return NextResponse.json({ error: { message: 'Usuário não encontrado', status: 404 } })
    }

    return NextResponse.json(store)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
        }
        const updated = await confirmOrderDelivery(id)
        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json({ error: { message: 'Erro do Servidor', status: 500 } })
    }
}

export async function DELETE(req: NextRequest, context: any) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    try {
        const deleted = await cancelOrder(id)
        return NextResponse.json(deleted)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}