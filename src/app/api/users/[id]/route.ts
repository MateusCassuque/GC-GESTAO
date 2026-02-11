import { disableUser, getUserById, updateUser } from '@/db/user/internalUser'
import { NextRequest, NextResponse } from 'next/server'


export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    const { storeId } = await req.json()

    if (!id || JSON.stringify(storeId)) {
        return NextResponse.json({ error: { message: 'IDs não fornecido', status: 400 } })
    }
    const store = await getUserById(id, storeId)

    if (!store || store instanceof Error) {
        return NextResponse.json({ error: { message: 'Usuário não encontrado', status: 404 } })
    }

    return NextResponse.json(store)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
        }

        const { name, role, isActive, } = await req.json()

        const updated = await updateUser(id, { name, role, isActive })
        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json({ error: { message: 'Erro do Servidor', status: 500 } })
    }
}

export async function DELETE(req: NextRequest, context: any) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    try {
        const deleted = await disableUser(id)
        return NextResponse.json(deleted)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}