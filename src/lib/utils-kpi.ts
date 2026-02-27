export function calculateTrend(current: number, previous: number) {
    if (!previous) {
        return {
            value: current,
            change: 0,
            trend: "neutral" as const
        }
    }

    const change = ((current - previous) / previous) * 100

    return {
        value: current,
        change,
        trend:
            change > 0 ? "up" :
                change < 0 ? "down" :
                    "neutral"
    }
}