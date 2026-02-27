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
    financial: any
    sales: any
    stock: any
    customers: any
    deliveries: any
    users: any
  }