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


            if (accountId) {
                const conta = await tx.financialAccount.findUnique({ where: { id: accountId } })

                if (!conta) throw new Error('Conta fornecida não existe')

                const resto = parseFloat(conta.balance.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')

                await tx.financialAccount.update({
                    where: { id: accountId }, data: {
                        balance: { decrement: amount }

                    }
                })
            } else {
                const conta = await tx.balance.findUnique({ where: { storeId } })

                if (!conta) throw new Error('Conta fornecida não existe')

                const resto = parseFloat(conta.amount.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')

                await tx.balance.update({
                    where: { storeId },
                    data: {
                        amount: { decrement: amount }
                    }
                })
            }

            const e = await tx.expense.create({
                data: { storeId, amount, category, note, accountFromid: accountId }
            })

            return e
        })

        return { success: true, data: response }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao registrar despesa" }
    }
}
