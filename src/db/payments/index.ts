'use server'


import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { ITop } from "@/types/admin"
import { addMonths } from "date-fns"


export async function GetPaymentsAdmin() {
    try {
        const payments = await prisma.payment.findMany({
            include: { store: true },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, data: payments }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function GetPaymentsByStore(storeId: string) {
    try {
        const payments = await prisma.payment.findMany({
            where: { storeId },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, data: payments }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function GetPaymentByStore(storeId: string) {
    try {
        const payment = await prisma.payment.findFirst({
            where: { storeId },
            orderBy: { createdAt: 'desc' },
            include: {
                store: { include: { subscriptions: { include: { plan: true } } } }
            }
        })

        return { success: true, data: payment }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function GetPaymentById(id: string) {
    try {
        const payment = await prisma.payment.findUnique({
            where: { id },
            include: {
                store: { include: { subscriptions: { include: { plan: true } } } }
            }
        })

        return { success: true, data: payment }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function AprovPayment(id: string) {
    try {
        const session = await auth()
        const user = session?.user
        const hoje = new Date()
        const month = addMonths(hoje, 1)
        // const week = addWeeks(hoje, 2)

        if (!user) throw new Error('Usuário não encontrado')
        if (user.role != 'ADMIN') throw new Error('Usuário não autorizado')

        const payment = await prisma.payment.findUnique({
            where: { id },
            include: {
                store: { include: { subscriptions: { include: { plan: true } } } }
            }
        })

        if (!payment) throw new Error('Pagamento não encontrado')

        await prisma.$transaction(async (tx) => {
            await tx.payment.update({
                where: { id },
                data: {
                    status: 'CONFIRMED',
                    userid: user.id,
                    userConfirmeAt: new Date().toISOString()
                },
            })

            await tx.notification.create({
                data: {
                    storeId: payment.store.id,
                    title: `✅ Pagamento Confirmado`,
                    message: `Pagamento aprovado com sucesso.`,
                    link: `/payments/${payment.id}`,
                }
            })
        })

        return { success: true, data: payment }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function AprovPaymentOrder(id: string) {
    try {
        const session = await auth()
        const user = session?.user
        const hoje = new Date()
        const month = addMonths(hoje, 1)

        if (!user) throw new Error('Usuário não encontrado')
        if (user.role != 'STORE_OWNER') throw new Error('Usuário não autorizado')

        const payment = await prisma.payment.findUnique({
            where: { id },
            include: {
                store: { include: { subscriptions: { include: { plan: true } } } }
            }
        })

        if (!payment) throw new Error('Pagamento não encontrado')

        await prisma.$transaction(async (tx) => {
            await tx.payment.update({
                where: { id },
                data: {
                    storeConfirme: true,
                    storeConfirmeAt: new Date().toISOString()
                },
            })

            await tx.store.update({
                where: { id: payment.store.id }, data: {
                    isActive: true
                }
            })

            await tx.subscription.update({
                where: { id: payment.store.subscriptions?.id }, data: {
                    status: 'ACTIVE',
                    currentPeriodEnd: month
                }
            })


            await tx.notification.create({
                data: {
                    title: `📝 Novo Pagamento`,
                    message: `Nova solicitação de Pagamento.`,
                    link: `/payments/${payment.id}`,
                    isAdmin: true
                }
            })
        })

        return { success: true, data: payment }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function PaymentReject(id: string) {
    try {
        const session = await auth()
        const user = session?.user
        const hoje = new Date()

        if (!user) throw new Error('Usuário não encontrado')
        if (user.role != 'ADMIN') throw new Error('Usuário não autorizado')

        const payment = await prisma.payment.findUnique({
            where: { id },
            include: {
                store: { include: { subscriptions: { include: { plan: true } } } }
            }
        })

        if (!payment) throw new Error('Pagamento não encontrado')

        await prisma.$transaction(async (tx) => {
            await tx.payment.update({
                where: { id },
                data: {
                    status: 'FAILED',
                    userid: user.id,
                    userConfirmeAt: new Date().toISOString()
                },
            })

            await tx.store.update({
                where: { id: payment.store.id }, data: {
                    isActive: false
                }
            })

            await tx.subscription.update({
                where: { id: payment.store.subscriptions?.id }, data: {
                    status: 'CANCELED',
                    currentPeriodEnd: hoje
                }
            })

            await tx.notification.create({
                data: {
                    storeId: payment.store.id,
                    title: `❌ Pagamento Rejeitado`,
                    message: `Solicitação de Pagamento não foi aprovada.`,
                    link: `/payments/${payment.id}`,
                }
            })
        })

        return { success: true, data: payment }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function PaymentKPI() {
    try {
        const session = await auth()
        const user = session?.user

        if (!user) throw new Error('Usuário não encontrado')
        if (user.role != 'ADMIN') throw new Error('Usuário não autorizado')

        const [payments, subscriptions, subscriptionsStatus] = await Promise.all([
            prisma.payment.groupBy({
                by: ['status'],
                _sum: { amount: true },
                _count: { id: true }
            }),

            prisma.subscription.groupBy({
                by: ['planId'],
                _count: { id: true },
            }),

            prisma.subscription.groupBy({
                by: ['status'],
                _count: { id: true }
            })
        ])

        const graphicData = await getDailyPaymentsMonth()

        const sbFiltered: ITop[] = []

        for (const ply of subscriptions) {
            const plan = await prisma.plan.findUnique({ where: { id: ply.planId } })

            sbFiltered.push({
                name: plan?.name || '',
                id: ply.planId,
                count: ply._count.id
            })
        }

        const data = {
            payments: payments.map(sb => {
                return {
                    status: sb.status,
                    count: sb._count.id,
                    total: sb._sum.amount,
                }
            }),

            subscriptions: sbFiltered,

            subscriptionsStatus: subscriptionsStatus.map(sb => {
                return {
                    status: sb.status,
                    total: sb._count.id
                }
            }),

            graphicData
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}

export async function getDailyPaymentsMonth() {
    const today = new Date()
    const startDate = new Date()
    startDate.setDate(today.getDate() - 29) // últimos 30 dias incluindo hoje

    // Agrupar direto no Prisma por dia e tipo
    const grouped = await prisma.payment.groupBy({
        by: ["createdAt"],
        where: {
            createdAt: { gte: startDate },
        },
        _sum: { amount: true },
        orderBy: { createdAt: "asc" }
    })

    // Montar map por dia
    const resultMap: Record<string, { total: number }> = {}

    grouped.forEach(g => {
        const dia = g.createdAt.toISOString().split("T")[0]

        if (!resultMap[dia]) resultMap[dia] = { total: 0, }

        resultMap[dia].total += g._sum.amount ?? 0
    })

    // Gerar todos os 30 dias, preenchendo zeros
    const labels: string[] = []
    const total: number[] = []

    for (let i = 0; i < 30; i++) {
        const d = new Date(startDate)
        d.setDate(startDate.getDate() + i)
        const dia = d.toISOString().split("T")[0]
        const data = resultMap[dia] ?? { total: 0, }

        labels.push(dia)
        total.push(data.total)
    }

    // Estrutura já pronta para Recharts
    const chartData = [
        {
            name: "Pagamento",
            data: total,
            stroke: "#4ade80", // Verde
            fill: "rgba(96, 165, 250, 0.2)"
        },
    ]

    return { labels, datasets: chartData }
}