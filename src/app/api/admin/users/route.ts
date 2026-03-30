

import { getUsersAdmi } from '@/db/admin'
import { NextResponse } from 'next/server'


export async function GET(req: Request) {
    try {
        const stores = await getUsersAdmi()
        return NextResponse.json(stores)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}