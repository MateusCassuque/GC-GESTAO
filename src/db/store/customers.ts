'use server'

import { prisma } from "@/lib/prisma"


export async function getCustomers(storeId: string) {
    try {
        const orders = await prisma.customer.findMany({
            where: {
                storeId,
            },
            include: {
                user: true
            },
            orderBy: { createdAt: 'desc' }
        })

        return { success: true, data: orders }
    } catch (error) {
        console.log(error)
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}