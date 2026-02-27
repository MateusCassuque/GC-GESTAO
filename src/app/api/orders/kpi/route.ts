import { getSalesKPIs } from "@/db/kpi/sales-kpi.actions"
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"


export async function GET(request: Request) {
    try {
        const session = await auth()
        if (!session?.user) {
            return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
        }

        const { searchParams } = new URL(request.url)
        // const dateFrom = searchParams.get('startDate') || undefined
        const storeId = searchParams.get('storeId')
        // const status = searchParams.get('status') as OrderStatus | undefined

        if (!storeId) {
            return NextResponse.json({ error: 'storeId é obrigatório' }, { status: 400 })
        }

        const orders = await getSalesKPIs(storeId)

        return NextResponse.json(orders)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
    }
}