import * as storeActions from '@/db'
import { getStoreBySlug } from '@/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: Request, context: any) {
    const { id } = await context.params as { id: string }
    if (!id) {
        return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
    }
    const store = await getStoreBySlug(id)

    if (store && 'success' in store && store.success === false) {
        return NextResponse.json(store, { status: 404 })
    }

    return NextResponse.json(store)
}

export async function PUT(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        if (!id) {
            return NextResponse.json({ error: { message: 'ID não fornecido', status: 400 } })
        }

        const { name, description, telefone, email, address, nif, logo, fileId } = await req.json()

        const updated = await storeActions.updateStore(id, {
            description,
            telefone,
            address,
            email,
            name,
            nif,
            logo,
            fileId
        })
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
        const deleted = await storeActions.disableStore(id)
        return NextResponse.json(deleted)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro do servidor', status: 500 } })
    }
}