'use server'

import { prisma } from "@/lib/prisma"
import { createNotification } from "../user/notificationService"


/**
 * @author Mateus Cassuque 
 * Aprova operacao e
 * - Atualiza BALANCE
 */

export async function aproveTransaction(storeId: string, transactionId: string, accountId?: string) {
    try {
        const data = await prisma.$transaction(async (tx) => {
            const transaction = await tx.transaction.findUnique({
                where: { id: transactionId }
            })

            if (!transaction) throw new Error('Operação não encontrada')

            const amount = transaction.amount

            if (accountId) {
                const conta = await tx.financialAccount.findUnique({
                    where: { id: accountId }
                })

                if (!conta) throw new Error('Conta fornecida não existe')

                const resto = parseFloat(conta.balance.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')

                await tx.financialAccount.update({
                    where: { id: conta.id },
                    data: {
                        balance: amount < 0 ? { decrement: amount * -1 } : { increment: amount },
                    }
                })

                await tx.transaction.update({
                    where: { id: transaction.id },
                    data: {
                        toAccountId: amount < 0 ? undefined : conta.id,
                        fromAccountId: amount < 0 ? conta.id : undefined,
                        status: 'REALIZADA',
                    }
                })

            } else {
                const conta = await tx.balance.findUnique({ where: { storeId } })

                if (!conta) throw new Error('Conta fornecida não existe')

                const resto = parseFloat(conta.amount.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')

                 await tx.transaction.update({
                    where: { id: transaction.id },
                    data: {
                        status: 'REALIZADA',
                    }
                })

                await tx.balance.update({
                    where: {
                        storeId
                    },
                    data: { amount: amount < 0 ? { decrement: amount * -1 } : { increment: amount } }
                })
            }

            await createNotification({
                title: 'Nova Confirmação de Pagamento',
                message: `Pedido #${transaction.orderId?.substring(0, 7)} foi Paga`,
                link: `/orders/${transaction.orderId}`,
                // userId: deliveryManId
                storeId: transaction.storeId
            })

            return transaction
        })

        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao aprovar Operação" }
    }
}
