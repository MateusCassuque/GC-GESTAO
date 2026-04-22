
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { JsonValue } from '@prisma/client/runtime/library'


export async function GET(req: Request) {
    try {
        const datas = [
            {
                name: "Starter",
                price: 5500,
                maxProducts: 2,
                comissao: 2,
                maxUsers: 2,
                features: [
                    'Registra até 2 Produtos',
                    '2 usuário',
                    'Praso de 15 dias',
                    '2% de Comissão sobre as vendas',
                    'Loja online básica',
                    'Catálogo de produtos',
                    'Gestão de pedidos',
                    'Painel simples'
                ],
                desc: 'Para começar a testar e validar seu negócio',
                highlight: false,
                cta: 'Começar Fácil'
            },
            {
                name: "Pro",
                price: 10500,
                maxProducts: 7,
                comissao: 1.5,
                maxUsers: 5,
                features: [
                    'Tudo do plano Start',
                    'Registra até 7 Produtos',
                    '5 usuário',
                    '1.5% de Comissão sobre as vendas',
                    'Relatórios avançados',
                    'Controle de estoque',
                    'Notificações em tempo real',
                    'Gestão de equipa',
                    'App instalável (PWA)'
                ],
                desc: 'Para negócios que querem crescer de verdade',
                highlight: false,
                cta: 'Começar Pro'
            },
            {
                name: "Business",
                price: 13500,
                desc: 'Para operações sérias e em crescimento rápido',
                maxProducts: 25,
                maxUsers: 15,
                comissao: 1.1,
                features: [
                    'Tudo do Pro',
                    'Registra até 25 Produtos',
                    '15 usuário',
                    '1.1% de Comissão sobre as vendas',
                    'Faturação automática',
                    'API e integrações',
                    'Suporte prioritário',
                    // 'Múltiplas lojas',
                    // 'Automação de processos'
                ],
                highlight: true,
                cta: 'Escalar agora',
            },
            {
                name: "premiun",
                desc: 'Para operações de Alto Nível',
                price: 25000,
                maxProducts: 999999,
                maxUsers: 100,
                comissao: 1,
                features: [
                    'Tudo do Business',
                    'Produtos Ilimitados',
                    'Até 100 usuário',
                    '1% de Comissão sobre as vendas',
                    'Faturação automática',
                    'API e integrações',
                    'Suporte prioritário',
                    'Múltiplas lojas',
                    // 'Automação de processos'
                ],
                highlight: false,
                cta: 'Começar premiun',
            }
        ]

        const plans: {
            name: string
            id: string
            createdAt: Date
            comissao: number | null
            price: number
            maxProducts: number
            maxUsers: number
            features: JsonValue
            highlight: boolean | null
            cta: string | null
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
        return NextResponse.json({ error: { message: 'Erro ao buscar os dados.' + err } })
    }
}
