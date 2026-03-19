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
                transactionsFrom: true,
                transactionsTo: true,
                expenses:true
            }
        })

        return { success: true, data: accounts }
    } catch (error) {
        return { success: false, error: 'Erro ao registrar conta.' }
    }
}