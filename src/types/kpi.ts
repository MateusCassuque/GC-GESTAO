import { AccountType, OrderStatus, UserRole } from "@prisma/client"
import { OrderWithRelations } from "./orders"

export type DateRange = {
    from?: Date
    to?: Date
}

export type KPIIndicator = {
    value: number
    change: number
    trend: "up" | "down" | "neutral"
}

export type DashboardKPIs = {
    financial: {
        revenue: {
            value: number
            change: number
            trend: string
        }
        expenses: number
        netProfit: number
        balance: number
        caixa: number
        contas: {
            name: string
            id: string
            createdAt: Date
            type: AccountType
            storeId: string | null
            updatedAt: Date
            bankName: string | null
            accountNo: string | null
            currency: string
            balance: number
        }[]
    }
    sales: {
        data: {
            totalOrders: number
            averageTicket?: number
            totalRevenue?: number
            deliveredOrders?: number
            ordersByStatus: Array<{ _count: number, status: OrderStatus }>
            hoje: {
                vendas: number
                vendasPendentes: number
                byStatusHoje: Array<{ _count: number, status: OrderStatus }>
            },
            bestSaler: {
                name: string | undefined
                image: string | null | undefined
                valor: number | null
                quantity: number
            }
            esteMes: {
                valor: number
                grown: number
            }
            mesAnterior: {
                valor: number
                grown: number
            }
            topProducts: Array<{ _sum: { quantity: number }, productId: string }>
            salesProducts: Array<{ _sum: { quantity: number }, productId: string }>
        }
    }
    stock: {
        data: {
            totalProducts: number,
            lowStockProducts: number,

            receitas: number,
            lucros: number,

            storeStock: number,
            storeSalles: number,

            totalEntrada: number,
            totalSalles: number,
            totalSallesValue: number,

            deliveryStock: number,
            deliveryProducts: number,
            deliverySalles: number,
            deliverySallesValue: number,

            activeDeliverys: number,
            totalConsigned: number,


            totalDevolvido: number,
            totalEntrege: number
            totalStock: number
        }
    }
    customers: {
        totalCustomers: number
        topCustomer: Array<{ _sum: { total: number }, customerId: string }>
    }
    deliveries: {
        totalDeliveries: number
        completed: number
        rate: number
        topDelivers: Array<{ _count: { deliveryManId: number }, deliveryManId: string }>
        entregas: OrderWithRelations[]
    }
    users: {
        users: Array<{ _count: number, role: UserRole }>
    }
}