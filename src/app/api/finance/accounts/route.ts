
import { NextResponse } from 'next/server'
import { FinanceAccountStore, GetFinanceAccount } from '@/db/finance/account'


export async function POST(req: Request,) {
    const { name, bankName, type, accountNo, storeId } = await req.json()

    const account = await FinanceAccountStore({ name, bankName, type, accountNo, storeId })

    if (account instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(account)
}

export async function GET(req: Request) {
    try {

        const { searchParams } = new URL(req.url)
        const storeId = searchParams.get('storeId') as string
        // const limitGet = searchParams.get('limit') 

        // const limitConverted = Number.parseInt(limitGet || '0')

        // const limit = Number.isNaN(limitConverted) ? undefined : limitConverted

        const stores = await GetFinanceAccount(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
