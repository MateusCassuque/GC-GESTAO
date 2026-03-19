
import { NextResponse } from 'next/server'
import { getFinancialLedger, manualAdjustment } from '@/db'


export async function POST(req: Request,) {
    const { storeId, amount, accountId, note } = await req.json()

    const store = await manualAdjustment(storeId, amount, note, accountId)

    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string
        const limitGet = searchParams.get('limit')

        const limitConverted = Number.parseInt(limitGet || '0')

        const limit = Number.isNaN(limitConverted) ? undefined : limitConverted

        const stores = await getFinancialLedger(storeId, limit)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
