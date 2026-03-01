
import { getDashboardKPIs } from '@/db/kpi/dashboard-kpi.actions'
import { NextResponse } from 'next/server'


export async function GET(req: Request) {
    try {

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string

        const stores = await getDashboardKPIs(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}