import { OrderStatus, UserRole } from "@prisma/client";

export interface KPI {
    financial: {
        revenue: { value: number; change: number; trend: 'neutral' | 'up' | 'down' };
        expenses: number;
        netProfit: number;
        balance: number;
    };
    sales: {
        success: boolean;
        data: {
            totalOrders: number;
            ordersByStatus: Array<{ _count: number; status: OrderStatus }>;
            averageTicket: number;
            topProducts: Array<{ _sum: { quantity: number }; productId: string }>;
        };
    };
    stock: {
        success: boolean;
        data: {
            totalProducts: number;
            lowStockProducts: number;
            stockValue: number;
            totalStock: number;
        };
    };
    customers: {
        totalCustomers: number;
        topCustomer: Array<{ _sum: { total: number }; customerId: string }>;
    };
    deliveries: {
        totalDeliveries: number;
        completed: number;
        rate: number;
    };
    users: {
        users: Array<{ _count: number; role: UserRole }>;
    };
  }