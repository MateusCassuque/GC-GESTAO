'use server'

import { prisma } from '@/lib/prisma'
import { StockHistoryReason } from '@prisma/client'
import { startOfMonth, endOfMonth, subDays } from 'date-fns'
import { getDailyTransactionsChartPremium, getFinancialKPIs } from '../kpi/financial-kpi.actions'
import { formatDate } from '@/lib/utils'
import { createNotification } from '../user/notificationService'
import { auth } from '@/lib/auth'

/* ======================================================
   🔐 FINANCE CORE – SERVER ACTIONS
   ====================================================== */

/**
 * Finaliza um pedido e processa o financeiro
 * - Entrada (VENDA)
 * - Saída (COMISSÃO)
 * - Atualiza BALANCE
 */
export async function completeOrder(orderId: string, contaId?: string) {
    try {
        const session = await auth()
        if (!session) throw new Error('Usuário não autenticado')
        if (session.user.role != 'ADMIN' && session.user.role != 'STORE_OWNER' && session.user.role != 'STORE_SALES')
            throw new Error('Usuário não autorizado')

        const data = await prisma.$transaction(async (tx) => {
            const order = await tx.order.findUnique({
                where: { id: orderId }, include: {
                    items: { include: { product: true } }, delivery: true,
                    customer: { include: { user: true } }
                }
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

            // ENTRADA / SAIDA
            await tx.transaction.updateMany({
                where: { orderId: order.id, category: 'VENDA', type: 'ENTRADA' },
                data: {
                    status: 'REALIZADA',
                    toAccountId: contaId
                }
            })


            // Cria histórico de estoque
            for (const item of order.items) {

                const lot = await tx.lot.findFirstOrThrow({
                    where: { id: item?.lotId || '' },
                })


                const deliveryStock = await tx.deliveryStock.findFirst({
                    where: {
                        productId: item.productId,
                        deliveryManId: order.delivery?.deliveryManId,
                        lotId: lot.id,
                        quantityRemaining: { gt: 0 }
                    }, include: { deliveryMan: true }
                })

                if (deliveryStock) {
                    const newSt = deliveryStock.quantityRemaining - item.quantity
                    if (newSt < 0) { throw new Error(`Stock indisponível, ajusta o stock do ${deliveryStock.deliveryMan.name}`) }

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

                    const newStL = lot.quantity - item.quantity
                    if (newStL < 0) { throw new Error('Stock indisponível, seleciona outro lot') }

                    await tx.product.update({
                        where: { id: item.productId },
                        data: { stock: { decrement: item.quantity } }
                    })

                    await tx.lot.update({
                        where: { id: lot.id, },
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

            if (contaId) {
                await tx.financialAccount.update({
                    where: { id: contaId }, data: {
                        balance: { increment: order.total }
                    }
                })
            } else {

                // BALANCE
                await tx.balance.upsert({
                    where: { storeId: order.storeId },
                    create: {
                        storeId: order.storeId,
                        amount: order.total
                    },
                    update: {
                        amount: { increment: order.total }
                    }
                })
            }


            await createNotification({
                title: 'Nova Entraga Concluida',
                message: `Pedido #${order.id.substring(0, 7)} foi marcado ${order.status.toLowerCase()} as ${formatDate(new Date().toISOString())}`,
                link: `/orders/${order.id}`,
                // userId: deliveryManId
                storeId: order.storeId
            })

            await createNotification({
                title: 'Nova Entraga Em Rota',
                message: `Pedido #${order.id.substring(0, 7)} foi marcado em Rota as ${formatDate(order.delivery?.startedAt || '')}`,
                link: `/orders/${order.id}`,
                userId: order.customer?.user.id
            })

            await tx.orderHistory.create({
                data: {
                    orderId: order.id,
                    userid: session.user.id,
                    tipo: 'finish',
                    descricao: `Pedido Finalizado por ${session.user.name} - ${session.user.role}`
                }
            })

            return order
        })
        return { success: true, data }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao finalizar venda" }
    }
}



/**
 * Ajuste manual de saldo (admin / correção)
 * amount positivo = ENTRADA
 * amount negativo = SAÍDA
 */
export async function manualAdjustment(storeId: string, amount: number, description: string, accountId?: string) {
    try {
        const type = amount > 0 ? 'ENTRADA' : 'SAIDA'

        const res = await prisma.$transaction(async (tx) => {
            const tr = await tx.transaction.create({
                data: {
                    storeId,
                    type,
                    category: 'AJUSTE',
                    amount: Math.abs(amount),
                    description,
                    toAccountId: accountId,
                    status: 'REALIZADA'
                }
            })

            const conta = await tx.financialAccount.findUnique({ where: { id: accountId } })

            if (accountId && !conta) throw new Error('Conta fornecida não existe.')

            accountId ? await tx.financialAccount.update({
                where: { id: accountId }, data: {
                    balance: { increment: amount }

                }
            }) : await tx.balance.update({
                where: { storeId },
                data: {
                    amount: { increment: amount }
                }
            })
            return tr
        })

        return { success: true, data: res }
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao finalizar Operação" }
    }
}

/* ======================================================
   📊 KPIs & RELATÓRIOS FINANCEIROS
   ====================================================== */

/**
 * Retorna KPIs financeiros do mês atual
 */
export async function getMonthlyKPIs(storeId: string) {
    try {

        const [transactions, despesas, balance, contas, despesasKPI, custosKPI, deleteTrash] = await Promise.all([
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
                },
                _count: { category: true }
            }),

            prisma.expense.groupBy({
                by: ['category'],
                where: {
                    storeId,
                },
                _sum: {
                    amount: true
                },
                _count: { category: true }
            }),

            prisma.transaction.deleteMany({
                where: {
                    amount: 0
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
                value: (e._sum.amount || 0) * -1,
                quantity: (e._count.category || 0),

            }
        })

        const custosDate = custosKPI.map(e => {
            return {
                category: e.category as string,
                value: (e._sum.amount || 0),
                quantity: (e._count.category || 0),

            }
        })

        const expensesChart = despesasDate.concat(custosDate)
        const { data: dataLine } = await getLine(storeId)


        for (const tx of transactions) {
            await prisma.transaction.updateMany({
                where: { id: tx.id, updatedAt: null }, data: {
                    updatedAt: tx.createdAt
                }
            })
        }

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
                    category: { not: 'TRANSFERENCIA' },
                    updatedAt: {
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
                pendente: tx.filter(e => (e.pendente && e.date === tl.date)).reduce((acc, t) => acc + (t.pendente < 0 ? t.pendente * -1 : t.pendente), 0)
            }
        })

        // await getDailyTransactionsChartPremium()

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
        take: limit,
    })
}