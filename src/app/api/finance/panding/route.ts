
import { NextResponse } from 'next/server'
import { getMonthlyPandingKPIs } from '@/db'
import { aproveTransaction } from '@/db/finance/aprov'


export async function POST(req: Request,) {
    const { storeId, transactionId, accountId } = await req.json()

    const store = await aproveTransaction(storeId, transactionId, accountId)

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string
        
        const stores = await getMonthlyPandingKPIs(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}

// export async function PATCH(req:Request) {
    
// }