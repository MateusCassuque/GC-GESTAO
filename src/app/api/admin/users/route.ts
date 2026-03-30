

import { getUsersAdmi } from '@/db/admin'
import { NextResponse } from 'next/server'


export async function GET(req: Request) {
    try {
        const users = await getUsersAdmi()
        return NextResponse.json(users)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}