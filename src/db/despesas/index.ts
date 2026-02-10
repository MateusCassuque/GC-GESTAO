'use server'

import { prisma } from "@/lib/prisma"
import { ExpenseCategory } from "@prisma/client"

export async function createExpense2(storeId: string, amount: number, category: ExpenseCategory, note?: string) {
    return prisma.$transaction(async (tx) => {
        await tx.expense.create({
            data: { storeId, amount, category, note }
        })

        await tx.transaction.create({
            data: {
                storeId,
                type: 'SAIDA',
                category: 'DESPESA',
                amount,
                description: note
            }
        })

        await tx.balance.update({
            where: { storeId },
            data: {
                amount: { decrement: amount }
            }
        })
    })
}

export async function manualAdjustment2(storeId: string, amount: number, description: string) {
    const type = amount > 0 ? 'ENTRADA' : 'SAIDA'

    return prisma.$transaction(async (tx) => {
        await tx.transaction.create({
            data: {
                storeId,
                type,
                category: 'AJUSTE',
                amount: Math.abs(amount),
                description
            }
        })

        await tx.balance.update({
            where: { storeId },
            data: {
                amount: { increment: amount }
            }
        })
    })
}