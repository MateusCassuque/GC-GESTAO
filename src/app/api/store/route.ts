import * as storeActions from '@/db'
import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(req: Request,) {
    const { name, description, ownerId, email, telefone, nif, address,planId } = await req.json()

    const store = await storeActions.createStore({ name, description, email, telefone, nif, address, planId }, ownerId)

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    return NextResponse.json(store)
}

export async function GET() {
    try {
        const session = await auth()

        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER'))
            return NextResponse.json({ success: false, error: 'Erro usuário não autorizado' })

        const stores = await storeActions.listStores()
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}