'use server'

import { prisma } from '@/lib/prisma'
import { OrderStatus, } from '@prisma/client'
import { subDays, subMonths, addDays, addMonths } from 'date-fns'


export async function getCustomerOrders(customerId: string, status?: OrderStatus, deliveredAt?: string, cursor?: string, page?: number) {
    const agora = new Date()

    const hoje = new Date(agora).toISOString()
    const amanha = addDays(hoje, 1)

    const semanaPassada = subDays(hoje, 7).toISOString()
    const estaSemana = addDays(hoje, 7).toISOString()

    const mesPassado = subMonths(hoje, 1).toISOString()
    const esteMes = addMonths(hoje, 1).toISOString()

    const ontem = deliveredAt &&
        (deliveredAt != 'today'
            && deliveredAt != 'week'
            && deliveredAt != 'month'
            && deliveredAt != 'yesterday'
            && deliveredAt != 'tomorrow'
            && deliveredAt != 'future'
            && deliveredAt != 'nextMonth'
            && deliveredAt != 'all'
        ) ? subDays(deliveredAt, 1).toISOString() : subDays(hoje, 1).toISOString()
    const anteontem = subDays(ontem, 1)

    const pageSize = 6

    try {
        const orders = await prisma.order.findMany({
            where: {
                customerId,
                AND: [
                    status ? status === 'all' as OrderStatus
                        ? {} : {
                            status
                        }
                        : {},

                    deliveredAt ? {
                        deliveredAt: deliveredAt === 'today' ? {
                            gte: ontem,
                            lte: hoje
                        } : deliveredAt === 'week' ? {
                            gte: semanaPassada,
                            lte: hoje
                        } : deliveredAt === 'yesterday' ? {
                            gte: anteontem,
                            lte: ontem
                        } : deliveredAt === 'tomorrow' ? {
                            gte: hoje,
                            lte: amanha
                        } : deliveredAt === 'future' ? {
                            gte: hoje,
                            lte: estaSemana
                        } : deliveredAt === 'month' ? {
                            gte: mesPassado,
                            lte: hoje
                        } : deliveredAt === 'nextMonth' ? {
                            gte: hoje,
                            lte: esteMes
                        } : deliveredAt === 'all' ? {}
                            : undefined
                    } : {}
                ]
            },
            include: {
                customer: { include: { user: true } },
                items: {
                    include: {
                        product: true
                    }
                },
                delivery: {
                    include: {
                        deliveryMan: true
                    }
                }
            },
            orderBy: { createdAt: 'desc' },

            ...(page ? {
                skip: (page - 1) * pageSize,
                take: pageSize + 1,

            } : {
                take: pageSize + 1,
            }),

            ...(page && {
                take: pageSize
            }),

            ...(cursor && {
                cursor: { id: cursor }
            }),
        })

        const total = orders.length ? await prisma.order.count({
            where: {
                customerId,
                AND: [
                    status ? status === 'all' as OrderStatus
                        ? {} : {
                            status
                        }
                        : {},

                    deliveredAt ? {
                        deliveredAt: deliveredAt === 'today' ? {
                            gte: ontem,
                            lte: hoje
                        } : deliveredAt === 'week' ? {
                            gte: semanaPassada,
                            lte: hoje
                        } : deliveredAt === 'yesterday' ? {
                            gte: anteontem,
                            lte: ontem
                        } : deliveredAt === 'tomorrow' ? {
                            gte: hoje,
                            lte: amanha
                        } : deliveredAt === 'future' ? {
                            gte: hoje,
                            lte: estaSemana
                        } : deliveredAt === 'month' ? {
                            gte: mesPassado,
                            lte: hoje
                        } : deliveredAt === 'nextMonth' ? {
                            gte: hoje,
                            lte: esteMes
                        } : deliveredAt === 'all' ? {}
                            : undefined
                    } : {}
                ]
            },
        }) : 0

        const ordersByStatus = await prisma.order.groupBy({
            by: ['status'],
            _count: { status: true },
            where: {
                customerId,
            },
            orderBy: { _count: { status: 'desc' } }
        })

        let nextCursor: string | null = null

        if (orders.length > pageSize) {
            const next = orders.pop()
            nextCursor = next?.id ?? null
        }

        return { success: true, data: { orders, nextCursor, total, ordersByStatus } }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}
