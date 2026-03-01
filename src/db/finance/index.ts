'use server'

import { prisma } from '@/lib/prisma'
import { ExpenseCategory } from '@prisma/client'
import { startOfMonth, endOfMonth } from 'date-fns'

/* ======================================================
   🔐 FINANCE CORE – SERVER ACTIONS
   ====================================================== */

/**
 * Finaliza um pedido e processa o financeiro
 * - Entrada (VENDA)
 * - Saída (COMISSÃO)
 * - Atualiza BALANCE
 */
export async function completeOrder(orderId: string) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({
            where: { id: orderId }
        })

        if (!order) throw new Error('Pedido não encontrado')

        // const COMMISSION_RATE = 0.1
        // const commission = order.total * COMMISSION_RATE
        const netAmount = order.total - (order?.deliveryFee || 0)

        // Atualiza status do pedido
        await tx.order.update({
            where: { id: orderId },
            data: { status: 'ENTREGUE' }
        })

        // Atualiza status da Entrega
        await tx.delivery.update({
            where: { id: order.deliveryId || '' },
            data: { status: 'ENTREGUE' }
        })

        // ENTRADA — 
        const transitionUpdate = await tx.transaction.findFirst({ where: { orderId: order.id, status: 'PENDENTE', category: 'VENDA', type: 'ENTRADA' } })
        await tx.transaction.update({
            where: { id: transitionUpdate?.id },
            data: {
                status: 'REALIZADA',
            }
        })

        // SAÍDA — COMISSÃO
        await tx.transaction.create({
            data: {
                storeId: order.storeId,
                type: 'SAIDA',
                category: 'ENTREGA',
                status: 'REALIZADA',
                amount: -(order?.deliveryFee || 0),
                orderId: order.id
            }
        })

        // BALANCE
        await tx.balance.upsert({
            where: { storeId: order.storeId },
            create: {
                storeId: order.storeId,
                amount: netAmount
            },
            update: {
                amount: { increment: netAmount }
            }
        })

        return { success: true }
    })
}

/**
 * Registra uma despesa manual
 */
export async function createExpense(storeId: string, amount: number, category: ExpenseCategory, note?: string) {
    return prisma.$transaction(async (tx) => {
        await tx.expense.create({
            data: {
                storeId,
                amount,
                category,
                note
            }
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

        return { success: true }
    })
}

/**
 * Ajuste manual de saldo (admin / correção)
 * amount positivo = ENTRADA
 * amount negativo = SAÍDA
 */
export async function manualAdjustment(storeId: string, amount: number, description: string) {
    const type = amount >= 0 ? 'ENTRADA' : 'SAIDA'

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

        return { success: true }
    })
}

/* ======================================================
   📊 KPIs & RELATÓRIOS FINANCEIROS
   ====================================================== */

/**
 * Retorna KPIs financeiros do mês atual
 */
export async function getMonthlyKPIs(storeId: string) {
    try {
        const start = startOfMonth(new Date())
        const end = endOfMonth(new Date())

        const transactions = await prisma.transaction.groupBy({
            by: ['type'],
            where: {
                storeId,
                status: 'REALIZADA',
                // createdAt: {
                //     gte: start,
                //     lte: end
                // }
            },
            _sum: {
                amount: true
            }
        })

        const balance = await prisma.balance.findUnique({
            where: { storeId }
        })

        const totalEntradas =
            transactions.find(t => t.type === 'ENTRADA')?._sum.amount ?? 0

        const totalSaidas =
            transactions.find(t => t.type === 'SAIDA')?._sum.amount ?? 0

        const lucro = totalEntradas + totalSaidas
        const margem =
            totalEntradas > 0 ? (lucro / totalEntradas) * 100 : 0

        const data = {
            balance: balance?.amount ?? 0,
            totalEntradas,
            totalSaidas,
            lucro,
            margem
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar KPI' }
    }
}

export async function getMonthlyPandingKPIs(storeId: string) {
    try {
        const start = startOfMonth(new Date())
        const end = endOfMonth(new Date())

        const transactions = await prisma.transaction.groupBy({
            by: ['type'],
            where: {
                storeId,
                status: 'PENDENTE',
                createdAt: {
                    gte: start,
                    lte: end
                }
            },
            _sum: {
                amount: true
            }
        })

        const balance = await prisma.balance.findUnique({
            where: { storeId }
        })

        const totalEntradas =
            transactions.find(t => t.type === 'ENTRADA')?._sum.amount ?? 0

        const totalSaidas =
            transactions.find(t => t.type === 'SAIDA')?._sum.amount ?? 0

        const lucro = totalEntradas - totalSaidas
        const margem =
            totalEntradas > 0 ? (lucro / totalEntradas) * 100 : 0

        const data = {
            balance: balance?.amount ?? 0,
            totalEntradas,
            totalSaidas,
            lucro,
            margem
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar KPI' }
    }
}

/**
 * Breakdown de despesas por categoria
 */
export async function getExpensesByCategory(storeId: string) {
    return prisma.transaction.groupBy({
        by: ['category'],
        where: {
            storeId,
            type: 'SAIDA'
        },
        _sum: {
            amount: true
        }
    })
}

/**
 * Histórico financeiro (ledger)
 */
export async function getFinancialLedger(storeId: string, limit = 20) {
    return prisma.transaction.findMany({
        where: { storeId },
        orderBy: { createdAt: 'desc' },
        take: limit
    })
}