'use server'

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"


export async function checkPlanLimit(storeId: string) {
    const subscription = await prisma.subscription.findUnique({
        where: { storeId },
        include: { plan: true }
    })

    if (!subscription) throw new Error("Sem Subscrição Activa")

    if (subscription.status !== "ACTIVE") {
        throw new Error("Subscrição inactiva")
    }

    if (subscription.currentPeriodEnd < new Date()) {
        throw new Error("Subscrição expirada")
    }

    return subscription.plan
}


export async function getPlans() {
    try {
        const plans = await prisma.plan.findMany()

        return { success: true, data: plans }
    } catch {
        return { success: false, error: 'Erro ao buscar planos' }
    }
}

export async function createPlan(planId: string, storeId: string) {
    try {
        const session = await auth()
        const hoje = new Date()
        // const month = addMonths(hoje, 1)
        // const week = addWeeks(hoje, 2)

        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER'))
            return { success: false, error: 'Erro usuário não autorizado' }

        if (!planId || !storeId)
            return { success: false, error: 'Plano e loja são obrigatórios' }

        if (session.user.role === 'STORE_OWNER') {
            const owner = await prisma.user.findUnique({
                where: { id: session.user.id },
                select: { storeId: true }
            })

            if (!owner?.storeId || owner.storeId !== storeId)
                return { success: false, error: 'Sem permissão para actualizar o plano desta loja' }
        }

        const findedPlan = await prisma.plan.findFirst({
            where: { id: planId }
        })

        if (!findedPlan) return { success: false, error: 'Plano não encontrado' }

        const store = await prisma.store.findUnique({
            where: { id: storeId },
            select: { id: true }
        })

        if (!store) return { success: false, error: 'Loja não encontrada' }

        const result = await prisma.$transaction(async (tx) => {
            const existingSubscription = await tx.subscription.findUnique({
                where: { storeId }
            })

            const subscription = existingSubscription
                ? await tx.subscription.update({
                    where: { storeId },
                    data: {
                        planId: findedPlan.id,
                        status: 'PAST_DUE',
                        currentPeriodEnd: hoje
                    }
                })
                : await tx.subscription.create({
                    data: {
                        storeId,
                        planId: findedPlan.id,
                        currentPeriodEnd: hoje,
                        status: 'PAST_DUE'
                    }
                })

            const payment = await tx.payment.create({
                data: {
                    storeId,
                    amount: findedPlan.price,
                    status: 'PENDING',
                    reference: '935044500'
                }
            })

            await tx.store.update({
                where: { id: storeId }, data: {
                    isActive: false
                }
            })

            await tx.notification.create({
                data: {
                    storeId,
                    title: existingSubscription ? `Actualização de Plano` : `Pagamento Pendente`,
                    message: existingSubscription
                        ? `Pedido de actualização para o plano ${findedPlan.name}, confirma o pagamento para activar o novo plano.`
                        : `Pedido de activação do plano ${findedPlan.name}, confirma o pagamento, após finalizar a transação.`,
                    link: `/payments/${payment.id}`,
                }
            })

            return { subscription, payment, updated: Boolean(existingSubscription) }
        })

        return {
            success: true,
            data: result.subscription,
            paymentId: result.payment.id,
            updated: result.updated
        }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao processar plano' }

    }
}
