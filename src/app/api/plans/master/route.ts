
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { JsonValue } from '@prisma/client/runtime/library'


export async function GET(req: Request) {
    try {
        const datas = [
            {
                name: "Starter",
                price: 0,
                maxProducts: 2,
                maxUsers: 1,
                features: {
                    Produtos: 2,
                    Usuários: 1,
                    Praso: 'Uma Semana',
                    Comissão: '5%'
                }
            },
            {
                name: "Pro",
                price: 10000,
                maxProducts: 25,
                maxUsers: 5,
                features: {
                    Produtos: 25,
                    Usuários: 5,
                    Praso: '1 Mês',
                    Comissão: '3%'
                }
            },
            {
                name: "Business",
                price: 15000,
                maxProducts: 50,
                maxUsers: 15,
                features: {
                    Produtos: 50,
                    Usuários: 15,
                    Praso: '1 Mês',
                    Comissão: '2.8%'
                }
            },
            {
                name: "premiun",
                price: 25000,
                maxProducts: 100,
                maxUsers: 20,
                features: {
                    Produtos: 100,
                    Usuários: 20,
                    Praso: '1 Mês',
                    Comissão: '2%'
                }
            }
        ]

        const plans: {
            name: string
            id: string
            createdAt: Date
            price: number
            maxProducts: number
            maxUsers: number
            features: JsonValue
        }[] = []

        for (const data of datas) {
            const plan = await prisma.plan.upsert({
                where: { name: data.name },
                create: { ...data },
                update: { ...data }
            })

            plans.push(plan)
        }

        return NextResponse.json(plans)
    } catch (err: any) {
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' } })
    }
}
