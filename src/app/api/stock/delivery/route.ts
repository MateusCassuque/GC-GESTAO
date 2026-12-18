import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { assignStockToDeliveryMan } from '@/db/stock/assignStockToDeliveryMan'
import { getDeliveryStock } from '@/db/stock/getDeliveryManStock'

export async function POST(req: Request) {
    try {
        const session = await auth()

        if (!session?.user?.id) {
            return NextResponse.json(
                { success: false, error: 'Sessão inválida.' },
                { status: 401 }
            )
        }

        const isAdmin = session.user.role === 'ADMIN'

        // Só a gestão pode atribuir stock; entregadores nunca se podem auto-atribuir.
        if (!isAdmin && session.user.role !== 'STORE_OWNER') {
            return NextResponse.json(
                { success: false, error: 'Não autorizado a atribuir stock.' },
                { status: 403 }
            )
        }

        const { deliveryManId, productId, quantity } = await req.json()

        if (!isAdmin) {
            const actor = await prisma.user.findUnique({
                where: { id: session.user.id },
                select: { storeId: true },
            })

            const [deliveryMan, product] = await Promise.all([
                prisma.deliveryMan.findUnique({
                    where: { id: deliveryManId },
                    select: { user: { select: { storeId: true } } },
                }),
                prisma.product.findUnique({
                    where: { id: productId },
                    select: { storeId: true },
                }),
            ])

            if (
                !actor?.storeId ||
                deliveryMan?.user.storeId !== actor.storeId ||
                product?.storeId !== actor.storeId
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Não autorizado a atribuir stock.',
                    },
                    { status: 403 }
                )
            }
        }

        const stock = await assignStockToDeliveryMan({
            deliveryManId,
            productId,
            quantity,
        })

        if (!stock.success) {
            return NextResponse.json(stock, { status: 400 })
        }

        return NextResponse.json(stock)
    } catch {
        return NextResponse.json(
            { success: false, error: 'Erro ao registar stock' },
            { status: 400 }
        )
    }
}

export async function GET(req: Request) {
    try {
        // const { storeId } = await req.json()

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await getDeliveryStock(storeId)
        return NextResponse.json(stores)
    } catch {
        return NextResponse.json({
            error: { message: 'Erro ao buscar os dados.' },
        })
    }
}
