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
    } catch (error) {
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

        const findedPlan = await prisma.plan.findFirst({
            where: { id: planId }
        })

        if (!findedPlan) return { success: true, error: 'Erro ao Subscrição' }

        const plan = await prisma.$transaction(async (tx) => {
            const subscription = await tx.subscription.create({
                data: {
                    storeId,
                    planId,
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
                    title: `Pagamento Pendente`,
                    message: `Pedido de activação do plano ${findedPlan.name}, confirma o pagamento, após finalizar a transação.`,
                    link: `/payments/${payment.id}`,
                }
            })

            return subscription
        })

        return { success: true, data: plan }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar planos' }

    }
}
