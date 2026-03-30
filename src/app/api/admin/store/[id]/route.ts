

import { ActiveStore, DeativeStore, DeleteStore } from '@/db/admin'
import { NextResponse } from 'next/server'

export async function POST(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }
        const { status } = await req.json()

        console.log(status)

        const store = status === 'Active' ? await ActiveStore(id) : await DeativeStore(id)
        return NextResponse.json(store)
    } catch (err: any) {
        return NextResponse.json({ error: { message: (err as Error).message || 'Erro ao buscar os dados.' } })
    }
}

export async function DELETE(req: Request) {
    try {
        const { id } = await req.json()

        const store = await DeleteStore(id)
        return NextResponse.json(store)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}