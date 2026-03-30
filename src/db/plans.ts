'use server'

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
