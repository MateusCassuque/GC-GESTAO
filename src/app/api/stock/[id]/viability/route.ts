import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { recalculateProductViability } from '@/db'

export async function POST(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const session = await auth()

        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Sessão inválida.' },
                { status: 401 }
            )
        }

        const { id } = await context.params
        if (!id) {
            return NextResponse.json(
                { success: false, error: 'ID não fornecido.' },
                { status: 400 }
            )
        }

        if (session.user.role !== 'ADMIN') {
            const [actor, product] = await Promise.all([
                prisma.user.findUnique({
                    where: { id: session.user.id },
                    select: { storeId: true },
                }),
                prisma.product.findUnique({
                    where: { id },
                    select: { storeId: true },
                }),
            ])

            if (!product) {
                return NextResponse.json(
                    { success: false, error: 'Produto não encontrado.' },
                    { status: 404 }
                )
            }

            if (!actor?.storeId || actor.storeId !== product.storeId) {
                return NextResponse.json(
                    { success: false, error: 'Não autorizado a actualizar este produto.' },
                    { status: 403 }
                )
            }
        }

        const body = await req.json()

        const result = await recalculateProductViability(id, {
            cost: body?.cost,
            price: body?.price,
            quantity: body?.quantity,
            taxes: body?.taxes,
            freight: body?.freight,
            marketing: body?.marketing,
            others: body?.others,
        })

        if (!result.success) {
            return NextResponse.json(result, { status: 400 })
        }

        return NextResponse.json(result)
    } catch {
        return NextResponse.json(
            { success: false, error: 'Erro ao recalcular viabilidade.' },
            { status: 400 }
        )
    }
}
