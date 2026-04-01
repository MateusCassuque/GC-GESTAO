'use server'

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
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

            await tx.notification.create({
                data: {
                    title: `📝 Novo Pagamento`,
                    message: `Nova solicitação de Pagamento.`,
                    link: `/payments/${payment.id}`,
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

            await tx.notification.create({
                data: {
                    storeId:payment.store.id,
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
