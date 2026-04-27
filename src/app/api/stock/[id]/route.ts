
import { NextRequest, NextResponse } from 'next/server'
import { adjustStock, disableProduct, getProductById, updateProduct } from '@/db'
import { auth } from '@/lib/auth'


export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    // const { storeId } = await req.json()

    if (!id) {
        return NextResponse.json({ error: 'IDs não fornecido', success: false })
    }

    const product = await getProductById(id)

    if (!product || product instanceof Error) {
        return NextResponse.json({ error: 'Usuário não encontrado', success: false })
    }

    return NextResponse.json(product)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: 'ID não fornecido', success: false })
        }

        const {
            name,
            price,
            middleStock,
            slowStock,
            description,
            color,
            size,
            type,
            stock,
            lotId,
            imageUrl,
            cost: unitCost,
            expiryAt,
            variante,
            price: newPrice } = await req.json()

        if (stock) {
            const updated = await adjustStock(id, stock, {
                type,
                lotId,
                unitCost,
                expiryAt,
                newPrice,
                imageUrl,
                variante

            })
            return NextResponse.json(updated)
        }

        const updated = await updateProduct(id, { name, price, middleStock, slowStock, color, size, type, description })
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