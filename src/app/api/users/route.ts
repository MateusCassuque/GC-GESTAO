import { listStoreUsers, createStoreUser } from '@/db/user/internalUser'
import { NextResponse } from 'next/server'


export async function POST(req: Request,) {
    const { name, email, password, role, storeId } = await req.json()

    const store = await createStoreUser({ name, email, password, role, storeId })

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET(req: Request) {
    try {
        const { storeId } = await req.json()
        const stores = await listStoreUsers(storeId)
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}