'use server'

import { prisma } from "@/lib/prisma"

export async function GetPaymentsAdmin() {
    try {
        const payments = await prisma.payment.findMany({ 
            include: { store: true } ,
            orderBy:{createdAt:'desc'}
        })

        return { success: true, data: payments }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pagamentos' }
    }
}