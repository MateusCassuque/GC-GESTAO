
import { NextRequest, NextResponse } from 'next/server'
import { adjustStock, disableProduct, getProductById, updateProduct } from '@/db'
import { auth } from '@/lib/auth'


export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    const { storeId } = await req.json()

    if (!id || JSON.stringify(storeId)) {
        return NextResponse.json({ error: 'IDs não fornecido', success: false })
    }
    const store = await getProductById(id, storeId)

    if (!store || store instanceof Error) {
        return NextResponse.json({ error: 'Usuário não encontrado', success: false })
    }

    return NextResponse.json(store)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: 'ID não fornecido', success: false })
        }

        const { name, price, isActive, stock, middleStock, slowStock, color, size, type, } = await req.json()

        if (stock) {
            const updated = await adjustStock(id, stock)
            return NextResponse.json(updated)
        }

        const updated = await updateProduct(id, { name, price, middleStock, slowStock, color, size, type })
        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json({ error: 'Erro do Servidor', success: false })
    }
}

export async function DELETE(req: NextRequest, context: any) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: 'ID não fornecido', success: false })
    }
    try {
        const deleted = await disableProduct(id)
        return NextResponse.json(deleted)
    } catch (err: any) {
        return NextResponse.json({ error: 'Erro do servidor', success: false })
    }
}