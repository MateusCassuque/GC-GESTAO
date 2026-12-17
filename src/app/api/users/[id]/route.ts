import { disableUser, EnableUser, getUserById, updateUser } from '@/db/user/internalUser'
import { CriptPassword } from '@/lib/criptPass'
import { NextRequest, NextResponse } from 'next/server'


type RouteContext = { params: Promise<{ id: string }> }


export async function GET(req: Request, context: RouteContext) {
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

export async function PUT(req: Request, context: RouteContext) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json(
                { success: false, error: { message: 'ID não fornecido', status: 400 } },
                { status: 400 }
            )
        }

        const body = await req.json()
        const { name, address, telefone, password: recivedPassword, image, fileId, email, role } = body

        const data: Parameters<typeof updateUser>[1] = {}

        if (name !== undefined) data.name = name
        if (address !== undefined) data.address = address
        if (telefone !== undefined) data.telefone = telefone
        if (image !== undefined) data.image = image
        if (fileId !== undefined) data.fileId = fileId
        if (typeof email === 'string' && email.trim()) {
            data.email = email.trim().toLowerCase()
        }
        if (typeof role === 'string' && role) {
            data.role = role as NonNullable<typeof data.role>
        }

        if (typeof recivedPassword === 'string' && recivedPassword.length > 0) {
            // O cliente já envia a palavra-passe cifrada (SHA-1). Aceitamos
            // também texto simples para compatibilidade com outros clientes.
            data.password = /^[a-f0-9]{40}$/i.test(recivedPassword)
                ? recivedPassword
                : CriptPassword(recivedPassword)
        }

        const updated = await updateUser(id, data)

        if (!updated?.success) {
            return NextResponse.json(
                {
                    success: false,
                    error: updated?.error || 'Erro ao actualizar utilizador',
                },
                { status: 400 }
            )
        }

        return NextResponse.json(updated)
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                error: (error as Error).message || 'Erro do Servidor',
            },
            { status: 500 }
        )
    }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    try {
        const deleted = await disableUser(id)
        return NextResponse.json(deleted)
    } catch {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    try {
        const deleted = await EnableUser(id)
        return NextResponse.json(deleted)
    } catch {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}