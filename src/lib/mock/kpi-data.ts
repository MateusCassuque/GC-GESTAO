export type Period = "today" | "7d" | "30d" | "12m"

export async function getDashboardKpis(period: Period) {
    await new Promise(resolve => setTimeout(resolve, 1000))

    const multiplier =
        period === "today" ? 0.1 :
            period === "7d" ? 0.5 :
                period === "30d" ? 1 :
                    6

    return {
        summary: {
            revenue: 12500000 * multiplier,
            revenueGrowth: 12.4,
            orders: Math.floor(842 * multiplier),
            ordersGrowth: 8.1,
            customers: Math.floor(312 * multiplier),
            customersGrowth: 5.7,
            pendingDeliveries: Math.floor(27 * multiplier)
        },
        revenueByMonth: [
            { month: "Jan", total: 1200000 * multiplier },
            { month: "Fev", total: 1800000 * multiplier },
            { month: "Mar", total: 1500000 * multiplier },
            { month: "Abr", total: 2200000 * multiplier },
            { month: "Mai", total: 2100000 * multiplier },
            { month: "Jun", total: 2700000 * multiplier }
        ],
        ordersByStatus: [
            { name: "Concluídos", value: 620 * multiplier },
            { name: "Pendentes", value: 150 * multiplier },
            { name: "Cancelados", value: 72 * multiplier }
        ],
        recentOrders: [
            {
                id: "ORD-001",
                customer: "Empresa Alfa",
                total: 350000 * multiplier,
                status: "Concluído"
            },
            {
                id: "ORD-002",
                customer: "Comercial Beta",
                total: 120000 * multiplier,
                status: "Pendente"
            }
        ]
    }
}