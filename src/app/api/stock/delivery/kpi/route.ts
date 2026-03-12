import { NextResponse } from 'next/server'
import { getDeliveryStockKPI } from '@/db/kpi/stock-kpi.actions'


export async function GET(req: Request) {
    try {
        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await getDeliveryStockKPI(storeId)
        // console.table(stores)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}