'use server'

import { prisma } from '@/lib/prisma'
import { StockHistoryReason } from '@prisma/client'
import { startOfMonth, endOfMonth, subDays } from 'date-fns'
import { getFinancialKPIs } from '../kpi/financial-kpi.actions'
import { formatDate } from '@/lib/utils'
import { createNotification } from '../user/notificationService'

/* ======================================================
   🔐 FINANCE CORE – SERVER ACTIONS
   ====================================================== */

/**
 * Finaliza um pedido e processa o financeiro
 * - Entrada (VENDA)
 * - Saída (COMISSÃO)
 * - Atualiza BALANCE
 */
export async function completeOrder(orderId: string, countId: string) {
    try {
        const data = await prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id: orderId }, include: { items: { include: { product: true } }, delivery: true }
            })

            if (!order) throw new Error('Pedido não encontrado')

            // const COMMISSION_RATE = 0.1
            // const commission = order.total * COMMISSION_RATE
            // const netAmount = order.total - (order?.deliveryFee || 0)

            // Atualiza status do pedido
            await tx.order.update({
                where: { id: orderId },
                data: { status: 'ENTREGUE', deliveredAt: new Date().toISOString() }
            })

            // Atualiza status da Entrega
            await tx.delivery.update({
                where: { id: order.deliveryId || '' },
                data: { status: 'ENTREGUE', completedAt: new Date().toISOString() }
            })

            // ENTRADA — 
            // const transitionUpdate = await tx.transaction.findFirst({ where: { orderId: order.id, status: 'PENDENTE', category: 'VENDA', type: 'ENTRADA' } })
            // const transitionsCost = await tx.transaction.findMany({ where: { orderId: order.id, status: 'PENDENTE', category: 'COMISSAO', type: 'SAIDA' } })

            // transitionsCost.map(async (e) => {
            //     await tx.transaction.update({
            //         where: { id: e.id },
            //         data: {
            //             status: 'REALIZADA',
            //         }
            //     })
            // })

            // await tx.transaction.update({
            //     where: { id: transitionUpdate?.id },
            //     data: {
            //         status: 'REALIZADA',
            //     }
            // })

            // SAÍDA — COMISSÃO / ENTREGA
            await tx.transaction.create({
                data: {
                    storeId: order.storeId,
                    type: 'SAIDA',
                    category: 'ENTREGA',
                    status: 'REALIZADA',
                    amount: -(order?.deliveryFee || 0),
                    orderId: order.id,
                    description: `Entrega do Pedido #${order.id.slice(0, 8)}`,
                }
            })

            // Registra transação financeira da Entrega
            await tx.transaction.create({
                data: {
                    storeId: order.storeId,
                    type: 'ENTRADA',
                    category: 'VENDA',
                    status: 'REALIZADA',
                    amount: order.total,
                    description: `Pedido #${order.id.slice(0, 8)}`,
                    orderId: order.id
                }
            })

            // Cria histórico de estoque
            for (const item of order.items) {

                const lot = await tx.lot.findFirstOrThrow({
                    where: { productId: item.productId, quantity: { gt: 0 } },
                    orderBy: { createdAt: 'asc' }
                })

                const deliveryStock = await tx.deliveryStock.findFirst({
                    where: {
                        productId: item.productId,
                        deliveryManId: order.delivery?.deliveryManId,
                        lotId: lot.id,
                        quantityRemaining: { gt: 0 }
                    }
                })

                if (deliveryStock) {
                    const newSt = deliveryStock.quantityRemaining - item.quantity
                    if (newSt < 0) { throw new Error('Stock indisponível, ajusta o stock') }

                    await tx.deliveryStock.update({
                        where: { id: deliveryStock.id }, data: {
                            quantityRemaining: { decrement: item.quantity },
                            quantitySold: { increment: item.quantity },
                        }
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: item.productId,
                            quantity: -item.quantity,
                            type: 'OUT',
                            reason: StockHistoryReason.DELIVERY_SALLE,
                            orderId: order.id,
                            lotId: lot?.id || ''
                        }
                    })

                } else {
                    const pr = await tx.product.findUniqueOrThrow({ where: { id: item.productId } })

                    if (!pr) { throw new Error('Produto não encontrado') }

                    const newSt = pr.stock - item.quantity
                    if (newSt < 0) { throw new Error('Stock indisponível') }

                    await tx.product.update({
                        where: { id: item.productId },
                        data: { stock: { decrement: item.quantity } }
                    })

                    await tx.lot.update({
                        where: { id: lot?.id, },
                        data: { quantity: { decrement: item.quantity } }
                    })

                    await tx.stockHistory.create({
                        data: {
                            productId: item.productId,
                            quantity: -item.quantity,
                            type: 'OUT',
                            reason: StockHistoryReason.ORDER_CREATE,
                            orderId: order.id,
                            lotId: lot?.id || ''
                        }
                    })
                }

            }

            // BALANCE
            // await tx.balance.upsert({
            //     where: { storeId: order.storeId },
            //     create: {
            //         storeId: order.storeId,
            //         amount: netAmount
            //     },
            //     update: {
            //         amount: { increment: netAmount }
            //     }
            // })

            await createNotification({
                title: 'Nova Entraga Concluida',
                message: `Pedido #${order.id.substring(0, 7)} foi marcado ${order.status.toLowerCase()} as ${formatDate(new Date().toISOString())}`,
                link: `/orders/${order.id}`,
                // userId: deliveryManId
                storeId: order.storeId
            })

            return order
        })
        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao finalizar venda" }
    }
}

/**
 * Registra uma despesa manual
 */
// export async function createExpense(storeId: string, amount: number, category: ExpenseCategory, note?: string) {
//     return prisma.$transaction(async (tx) => {
//         await tx.expense.create({
//             data: {
//                 storeId,
//                 amount,
//                 category,
//                 note
//             }
//         })

//         await tx.transaction.create({
//             data: {
//                 storeId,
//                 type: 'SAIDA',
//                 category: 'DESPESA',
//                 amount,
//                 description: note
//             }
//         })

//         await tx.balance.update({
//             where: { storeId },
//             data: {
//                 amount: { decrement: amount }
//             }
//         })

//         return { success: true }
//     })
// }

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

        const [transactions, despesas, balance, contas, despesasKPI, custosKPI,] = await Promise.all([
            prisma.transaction.findMany({
                where: {
                    storeId,
                }, orderBy: {
                    createdAt: 'desc'
                }, include: {
                    order: { include: { items: { include: { product: { select: { name: true } } } } } }
                }
            }),

            prisma.expense.findMany({
                where: {
                    storeId,
                }, orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.balance.findFirst({
                where: {
                    storeId,
                },
            }),

            prisma.financialAccount.findMany({
                where: {
                    storeId,
                },
            }),

            prisma.transaction.groupBy({
                by: ['category'],
                where: {
                    storeId,
                    type: 'SAIDA',
                    AND: [
                        { category: { not: 'COMISSAO' } },
                        { category: { not: 'TRANSFERENCIA' } }
                    ]
                },
                _sum: {
                    amount: true
                }
            }),

            prisma.expense.groupBy({
                by: ['category'],
                where: {
                    storeId,
                },
                _sum: {
                    amount: true
                }
            }),

        ])

        const totalDespesas = despesas.reduce((acc, d) => acc + d.amount, 0)

        const responseKpi = await getFinancialKPIs(storeId)

        const totalEntradas = transactions.filter(t => t.type === 'ENTRADA'
            && t.status === 'REALIZADA').reduce((acc, tr) => acc + tr.amount, 0)

        const totalEntradasPendentes = transactions.filter(t => t.type === 'ENTRADA'
            && t.status === 'PENDENTE').reduce((acc, tr) => acc + tr.amount, 0)

        const totalSaidas = transactions.filter(t => t.type === 'SAIDA'
            && t.status === 'REALIZADA'
            && t.category != 'COMISSAO').reduce((acc, tr) => acc + tr.amount, 0)

        const totalCustos = transactions.filter(t => t.type === 'SAIDA'
            && t.status === 'REALIZADA').reduce((acc, tr) => acc + tr.amount, 0)

        const receitas = (balance?.amount || 0) + (contas.reduce((acc, c) => acc + parseInt(c.balance.toFixed(1)), 0))
        const lucro = totalEntradas + totalCustos

        const margem = totalEntradas > 0 ? (((lucro) / receitas) * 100).toFixed(2) : 0

        const despesasDate = despesasKPI.map(e => {
            return {
                category: e.category as string,
                value: (e._sum.amount || 0) * -1
            }
        })


        const custosDate = custosKPI.map(e => {
            return {
                category: e.category as string,
                value: (e._sum.amount || 0)
            }
        })

        const expensesChart = despesasDate.concat(custosDate)
        const { data: dataLine } = await getLine(storeId)

        const data = {
            revenue: {
                value: lucro,
                growth: margem
            },
            dataLine,
            caixa: balance?.amount || 0,
            balance: receitas,
            Ledge: transactions.filter(e => e.category != 'COMISSAO'),
            CMV: transactions.filter(e => e.category === 'COMISSAO'),
            expensesChart,

            totalEntradas,
            totalSaidas,
            totalEntradasPendentes,
            despesas: despesas,
            totalDespesas,
            totalCustos,
            ...responseKpi
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar KPI' }
    }
}


export async function getLine(storeId: string) {
    try {
        const now = new Date()

        const subdays7 = subDays(now, 7)

        const [transactions] = await Promise.all([
            prisma.transaction.findMany({
                where: {
                    storeId,
                    createdAt: {
                        gte: subdays7,
                        lte: now
                    }
                }, orderBy: {
                    createdAt: 'asc'
                }, include: {
                    order: { include: { items: { include: { product: { select: { name: true } } } } } }
                }
            }),
        ])

        const tx = transactions.map(t => {
            return {
                date: t.createdAt.toLocaleDateString('pt-PT', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                }),

                entradas: (t.type === 'ENTRADA' && t.status === 'REALIZADA') ? t.amount : 0,
                saida: (t.type === 'SAIDA' && t.status === 'REALIZADA' && t.category != 'COMISSAO') ? t.amount : 0,
                pendente: t.status === 'PENDENTE' ? t.amount : 0
            }
        })

        const timeLine = Object.values(
            tx.reduce((acc: any, item: any) => {
                if (!acc[item.date]) {
                    acc[item.date] = { date: item.date }
                }
                return acc
            }, { date: '' })
        )

        const line = timeLine.map((tl: any) => {
            return {
                date: tl.date as string,
                entrada: tx.filter(e => (e.entradas && e.date === tl.date)).reduce((acc, t) => acc + t.entradas, 0),
                saida: tx.filter(e => (e.saida && e.date === tl.date)).reduce((acc, t) => acc + (t.saida < 0 ? t.saida * -1 : t.saida), 0),
                pendente: tx.filter(e => (e.pendente && e.date === tl.date)).reduce((acc, t) => acc + (t.pendente), 0)
            }
        })

        const data = line.filter(e => e.date)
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