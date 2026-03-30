
import { NextResponse } from 'next/server'
import { getPlans } from '@/db/plans'


export async function GET(req: Request) {
    try {
        const plans = await getPlans()
        return NextResponse.json(plans)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
