
import { NextResponse } from 'next/server'
import { createExpense, getFinancialLedger } from '@/db'


export async function POST(req: Request,) {
    const { storeId, amount, category, note } = await req.json()

    const store = await createExpense(storeId, amount, category, note)

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {
        const { storeId } = await req.json()
        const stores = await getFinancialLedger(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}