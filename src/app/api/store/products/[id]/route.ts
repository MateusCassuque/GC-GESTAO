
import { GetProductId } from '@/db'
import { NextResponse } from 'next/server'


export async function GET(req: Request, context: any) {
    try {
        const { id } = await context.params as { id: string }


        const product = await GetProductId(id)
        return NextResponse.json(product)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}