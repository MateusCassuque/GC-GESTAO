import { OrderStatus, UserRole } from "@prisma/client"
import { IOrder, OrderWithRelations } from "./orders"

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
        revenue: { value: number, change: number, trend: 'neutral' | 'up' | 'down' }
        expenses: number
        netProfit: number
        balance: number
    }
    sales: {
        success: boolean
        data: {
            totalOrders: number
            ordersByStatus: Array<{ _count: number, status: OrderStatus }>
            averageTicket: number
            topProducts: Array<{ _sum: { quantity: number }, productId: string }>
        }
    }
    stock: {
        success: boolean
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
        topDelivers: Array<{ _count: { deliveryManId: number }; deliveryManId: string }>
        entregas: OrderWithRelations[]
    }
    users: {
        users: Array<{ _count: number, role: UserRole }>
    }
}