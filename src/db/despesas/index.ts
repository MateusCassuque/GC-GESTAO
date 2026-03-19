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
    accountId?: string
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
