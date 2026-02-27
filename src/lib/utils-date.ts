export function buildDateFilter(dateRange?: { from?: Date; to?: Date }) {
    if (!dateRange?.from && !dateRange?.to) return {}

    return {
        createdAt: {
            gte: dateRange?.from,
            lte: dateRange?.to
        }
    }
}

export function getPreviousPeriod(range?: { from?: Date; to?: Date }) {
    if (!range?.from || !range?.to) return undefined

    const diff = range.to.getTime() - range.from.getTime()

    return {
        from: new Date(range.from.getTime() - diff),
        to: new Date(range.to.getTime() - diff)
    }
  }