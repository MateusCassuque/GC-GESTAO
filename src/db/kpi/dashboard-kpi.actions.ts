"use server"

import { getFinancialKPI, getFinancialKPIs } from "./financial-kpi.actions"
import { getSalesKPIs } from "./sales-kpi.actions"
import { getStockKPIs } from "./stock-kpi.actions"
import { getCustomerKPIs } from "./customer-kpi.actions"
import { getDeliveryKPIs } from "./delivery-kpi.actions"
import { getUserKPIs } from "./user-kpi.actions"

export async function getDashboardKPIs(storeId: string, dateRange?: any) {
    try {
        const [
            financial,
            sales,
            stock,
            customers,
            deliveries,
            users
        ] = await Promise.all([
            getFinancialKPI(storeId, dateRange),
            getSalesKPIs(storeId, dateRange),
            getStockKPIs(storeId),
            getCustomerKPIs(storeId),
            getDeliveryKPIs(storeId),
            getUserKPIs(storeId)
        ])

        const data = {
            financial,
            sales,
            stock,
            customers,
            deliveries,
            users
        }

        return { success: true, data }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar KPI de Dashboard' }
    }
}