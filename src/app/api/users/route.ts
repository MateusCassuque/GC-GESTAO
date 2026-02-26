import { listStoreUsers, createStoreUser } from '@/db/user/internalUser'
import { CriptPassword } from '@/lib/criptPass'
import { UserRole, UserStatus } from '@prisma/client'
import { NextResponse } from 'next/server'


export async function POST(req: Request,) {
    const { name, email, role, storeId, telefone, address } = await req.json()

    const store = await createStoreUser(storeId, { name, email, role, telefone, address })

    if (store instanceof Error) {
        return NextResponse.json({ error: { message: 'Erro ao registar loja', status: 400 } })
    }
    
    return NextResponse.json(store)
}

export async function GET(req: Request, context: any) {
    try {
        const { searchParams } = new URL(req.url)
        const type = searchParams.get('type') as UserRole || undefined
        const storeId = searchParams.get('storeId') as string
        const status = searchParams.get('status') as UserStatus | undefined

        const response = await listStoreUsers(storeId, type, status)
        return NextResponse.json(response)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + JSON.stringify(context) } })
    }
}