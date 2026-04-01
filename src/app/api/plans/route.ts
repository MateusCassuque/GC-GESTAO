
import { NextResponse } from 'next/server'
import { getPlans, createPlan } from '@/db/plans'


export async function GET(req: Request) {
    try {
        const plans = await getPlans()
        return NextResponse.json(plans)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}

export async function POST(req: Request) {
    try {
        const { storeId, planId } = await req.json()

        const plans = await createPlan(planId, storeId)
        return NextResponse.json(plans)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
