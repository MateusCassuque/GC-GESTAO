

import { fixAdmin } from '@/db'
import { NextResponse } from 'next/server'


export async function GET(req: Request, context: any) {
    try {
        const response = await fixAdmin()
        return NextResponse.json(response)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + JSON.stringify(context) } })
    }
}