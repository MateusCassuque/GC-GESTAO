
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
    try {

        const plan = await prisma.plan.findFirst({
            where: { name: 'Premiun' }
        })


        if (plan) await prisma.plan.delete({ where: { id: plan.id } })

        return NextResponse.json(plan)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + err } })
    }
}
