import { disableUser, EnableUser, getUserById, updateUser } from '@/db/user/internalUser'
import { CriptPassword } from '@/lib/criptPass'
import { NextRequest, NextResponse } from 'next/server'


export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }

    if (!id) {
        return NextResponse.json({ error: { message: 'IDs não fornecido', status: 400 } })
    }
    const user = await getUserById(id)

    if (!user || user instanceof Error) {
        return NextResponse.json({ error: { message: 'Usuário não encontrado', status: 404 } })
    }

    return NextResponse.json(user)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
        }

        const { name, address, telefone, password: recivedPassword, image, fileId } = await req.json()
        const password = CriptPassword(recivedPassword)

        const updated = await updateUser(id, { name, address, telefone, password, image, fileId })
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

export async function PATCH(req: NextRequest, context: any) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    try {
        const deleted = await EnableUser(id)
        return NextResponse.json(deleted)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}