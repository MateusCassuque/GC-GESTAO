import { NextResponse } from 'next/server'
import { SalesFix } from '@/db/kpi/sales-kpi.actions'

export async function GET(request: Request) {
    try {
        const orders = await SalesFix()
        return NextResponse.json(orders)
    } catch (error) {
        return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
    }
}
