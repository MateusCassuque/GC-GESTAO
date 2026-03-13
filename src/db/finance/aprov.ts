'use server'

import { prisma } from "@/lib/prisma"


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

            if (accountId) {
                const conta = await tx.financialAccount.findUnique({
                    where: { id: accountId }
                })

                if (!conta) throw new Error('Conta não encontrada')
            }

            const transactionUpdated = await tx.transaction.update({
                where: { id: transaction.id },
                data: {
                    status: 'REALIZADA',
                    // category: accountId?'TRANSFERENCIA':transaction.category,
                    // amount: accountId ? transaction.amount * -1 : transaction.amount
                }
            })

            accountId ? await tx.financialAccount.update({
                where: { id: accountId },
                data: {
                    balance: { increment: transaction.amount }
                }
            }) : await tx.balance.update({
                where: {
                    storeId
                },
                data: { amount: { increment: transaction.amount } }
            })

            // await createNotification({
            //     title: 'Nova Entraga Concluida',
            //     message: `Pedido #${order.id.substring(0, 7)} foi marcado ${order.status.toLowerCase()} as ${formatDate(new Date().toISOString())}`,
            //     link: `/orders/${order.id}`,
            //     // userId: deliveryManId
            //     storeId: order.storeId
            // })

            return transactionUpdated
        })

        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao aprovar Operação" }
    }
}
