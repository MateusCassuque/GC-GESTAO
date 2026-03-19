'use server'

import { prisma } from "@/lib/prisma"
import { IFinanceAccountCreate } from "@/types"


export async function FinanceAccountStore(data: IFinanceAccountCreate) {
    try {
        const { name, bankName, type, accountNo, storeId } = data

        const exit = await prisma.financialAccount.findFirst({
            where: {
                accountNo,
                storeId,
                bankName
            }
        })

        if (exit) return { success: false, error: 'Conta já existe' }

        const newAccount = await prisma.financialAccount.create({
            data: {
                name,
                bankName,
                type,
                accountNo,
                storeId
            }
        })

        return { success: true, data: newAccount }
    } catch (error) {
        return { success: false, error: 'Erro ao registrar conta.' }
    }
}

export async function GetFinanceAccount(storeId: string) {
    try {
        const accounts = await prisma.financialAccount.findMany({
            where: { storeId },
            include: {
                transactionsFrom: { orderBy: { updatedAt: 'desc' } },
                transactionsTo: { orderBy: { updatedAt: 'desc' } },
                expenses: { orderBy: { createdAt: 'desc' } }
            }
        })

        return { success: true, data: accounts }
    } catch (error) {
        return { success: false, error: 'Erro ao registrar conta.' }
    }
}

export async function FinanceAccountTransfer(amount: number, note?: string, accountId?: string, accountIdPara?: string) {
    try {
        const transfer = await prisma.$transaction(async (tx) => {
            const remetente = accountId ? await tx.financialAccount.findUnique({ where: { id: accountId } }) : undefined
            const beneficiario = accountIdPara ? await tx.financialAccount.findUnique({ where: { id: accountIdPara } }) : undefined

            if (!beneficiario && !remetente) throw new Error('Contas não encontradas')

            if (remetente) {
                const resto = parseFloat(remetente.balance.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')
            } else {
                const conta = await tx.balance.findUnique({ where: { storeId: beneficiario?.storeId || '' } })

                if (!conta) throw new Error('Conta fornecida não existe')

                const resto = parseFloat(conta.amount.toString()) - amount
                if (resto < 0) throw new Error('Saldo insuficiente ')
            }

            remetente ? await tx.financialAccount.update({
                where: { id: remetente.id }, data: {
                    balance: { decrement: amount }
                }
            }) : await tx.balance.update({
                where: { storeId: beneficiario?.storeId || '' }, data: {
                    amount: { decrement: amount }
                }
            })

            beneficiario ? await tx.financialAccount.update({
                where: { id: beneficiario.id }, data: {
                    balance: { increment: amount }
                }
            }) : await tx.balance.update({
                where: { storeId: remetente?.storeId || '' }, data: {
                    amount: { increment: amount }
                }
            })

            const send = await tx.transaction.create({
                data: {
                    storeId: remetente?.storeId || beneficiario?.storeId || '',
                    type: 'SAIDA',
                    category: 'TRANSFERENCIA',
                    status: 'REALIZADA',
                    description: `Trasferência para ${beneficiario ? beneficiario.bankName : '45 - caixa'} - ${note}`,
                    amount: - amount,
                    fromAccountId: remetente ? remetente.id : undefined
                }
            })

            await tx.transaction.create({
                data: {
                    storeId: remetente?.storeId || beneficiario?.storeId || '',
                    type: 'ENTRADA',
                    category: 'TRANSFERENCIA',
                    status: 'REALIZADA',
                    description: `Trasferência de ${remetente ? remetente.bankName : '45 - caixa'} - ${note}`,
                    amount: amount,
                    toAccountId: beneficiario ? beneficiario.id : undefined
                }
            })

            return send
        })


        return { success: true, data: transfer }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao finalizar Transferência" }
    }
}
