'use server'

import { prisma } from "@/lib/prisma"
import { ITop } from "@/types/admin"
import { use } from "react"




export async function getAdminKpi() {
    try {
        const [
            totalStores,
            usersStore,
            usersRole,
            ordersStatus,
            ordersStore,
            topCustomer,
            topDelivers,
            topStores,
        ] = await Promise.all([
            prisma.store.count(),

            prisma.user.groupBy({
                by: ['storeId'],
                _count: { id: true },
                where: { role: { not: 'ADMIN' } }
            }),

            prisma.user.groupBy({
                by: ['role'],
                _count: { role: true },
                where: { role: { not: 'ADMIN' } }
            }),

            prisma.order.groupBy({
                by: ['status'],
                _count: { status: true },

            }),

            prisma.order.groupBy({
                by: ['storeId'],
                _count: { storeId: true },

            }),

            prisma.order.groupBy({
                by: ["customerId"],
                _sum: { total: true },
                _count: { customerId: true },
                orderBy: { _sum: { total: "desc" } },
                take: 3
            }),

            prisma.delivery.groupBy({
                by: ["deliveryManId"],
                where: { status: 'ENTREGUE' },
                _count: { deliveryManId: true },
                orderBy: {
                    _count: { deliveryManId: "desc" }
                },
                take: 3,
            }),

            prisma.order.groupBy({
                by: ["storeId"],
                where: { status: 'ENTREGUE' },
                _count: { id: true },
                _sum: { total: true },
                orderBy: {
                    _count: { storeId: "desc" }
                },
                take: 3,
            }),
        ])

        const totalUsers = usersRole.reduce((acc, us) => acc + us._count.role, 0)
        const totalClientes = usersRole.filter((u) => u.role === 'CUSTOMER').reduce((acc, us) => acc + us._count.role, 0)
        const totalEntregadores = usersRole.filter((u) => u.role === 'DELIVERY').reduce((acc, us) => acc + us._count.role, 0)
        const totalEncomendas = ordersStatus.reduce((acc, us) => acc + us._count.status, 0)

        const userPorLoja: ITop[] = []

        for (const user of usersStore) {
            const loja = await prisma.store.findUnique({ where: { id: user.storeId || '' } })

            userPorLoja.push({
                count: user._count.id,
                id: user.storeId || '',
                name: loja?.name || ''
            })
        }

        const orderPorLoja: ITop[] = []

        for (const order of ordersStore) {
            const loja = await prisma.store.findUnique({ where: { id: order.storeId || '' } })

            orderPorLoja.push({
                count: order._count.storeId,
                id: order.storeId || '',
                name: loja?.name || ''
            })
        }

        const topClient: ITop[] = []

        for (const cli of topCustomer) {
            const client = await prisma.customer.findUnique({ where: { id: cli.customerId || '' } })

            topClient.push({
                count: cli._count.customerId,
                sum: cli._sum.total,
                id: cli.customerId || '',
                name: client?.name || ''
            })
        }

        const topEntregador: ITop[] = []

        for (const dly of topDelivers) {
            const entregador = await prisma.deliveryMan.findUnique({ where: { id: dly.deliveryManId || '' } })

            topEntregador.push({
                count: dly._count.deliveryManId,
                id: dly.deliveryManId || '',
                name: entregador?.name || ''
            })
        }

        const topStore: ITop[] = []

        for (const st of topStores) {
            const loja = await prisma.store.findUnique({ where: { id: st.storeId || '' } })

            topStore.push({
                count: st._count.id,
                sum: st._sum.total,
                id: st.storeId || '',
                name: loja?.name || ''
            })
        }

        const data = {
            totalStores,
            totalUsers,
            totalClientes,
            totalEntregadores,
            totalEncomendas,
            usersRole,

            usersStore: userPorLoja,

            ordersStatus,

            ordersStore: orderPorLoja,

            topCustomer: topClient,
            topDelivers: topEntregador,
            topStores: topStore,
        }

        return { success: true, data }

    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar KPI' }
    }
}