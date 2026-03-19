'use server'

import { prisma } from "@/lib/prisma"
import { ExpenseCategory } from "@prisma/client"


/**
 * Criar produto
 * @author Mateus Cassuque
 * @description Função para registrar despesas
 * @returns
 * id: string;
    storeId: string;
    createdAt: Date;
    category: $Enums.ExpenseCategory;
    amount: number;
    note: string | null;

 * }
 */
export async function createExpense(storeId: string, amount: number, category: ExpenseCategory, note?: string, accountId?: string) {
    try {
        const response = await prisma.$transaction(async (tx) => {
            const e = await tx.expense.create({
                data: { storeId, amount, category, note, accountFromid: accountId }
            })

            accountId ? await tx.financialAccount.update({
                where: { id: accountId }, data: {
                    balance: { decrement: amount }

                }
            }) : await tx.balance.update({
                where: { storeId },
                data: {
                    amount: { decrement: amount }
                }
            })

            return e
        })

        return { success: true, data: response }
    } catch (error) {
        return { success: false, error: 'Erro ao registrar despesa' }
    }
}


/**
 * Criar produto
 * @author Mateus Cassuque
 */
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