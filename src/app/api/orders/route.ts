import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { OrderStatus } from '@prisma/client'
import { createOrder, getOrders } from '@/db'

export async function GET(request: Request) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        const storeId = searchParams.get('storeId')
        const status = searchParams.get('status') as OrderStatus | undefined

        if (!storeId) {
            return NextResponse.json({ error: 'storeId é obrigatório' }, { status: 400 })
        }

        const orders = await getOrders(storeId,status)

        return NextResponse.json(orders)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
        }

        const body = await request.json()
        const { storeId, ...data } = body

        const order = await createOrder(storeId,data)

        return NextResponse.json(order)
    } catch (error) {
        return NextResponse.json({ error: 'Erro ao criar pedido' }, { status: 500 })
    }
}