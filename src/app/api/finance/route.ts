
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

// export async function PATCH(req:Request) {
    
// }