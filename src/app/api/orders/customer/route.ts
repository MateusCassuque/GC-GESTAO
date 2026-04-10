import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { OrderStatus } from '@prisma/client'
import { getCustomerOrders } from '@/db/order/customer'

export async function GET(request: Request) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        // const diferenca = searchParams.get('diferenca') || undefined
        const deliveredAt = searchParams.get('deliveredAt') || undefined
        const customerId = searchParams.get('customerId')
        const status = searchParams.get('status') as OrderStatus | undefined
        const cursor = searchParams.get('cursor') as string | undefined
        const page = searchParams.get('page')

        const pageNumber = page ? parseInt(page) : undefined

        if (!customerId) {
            return NextResponse.json({ error: 'customerId é obrigatório' }, { status: 400 })
        }

        const orders = await getCustomerOrders(customerId, status, deliveredAt, cursor, pageNumber)

        return NextResponse.json(orders)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
    }
}