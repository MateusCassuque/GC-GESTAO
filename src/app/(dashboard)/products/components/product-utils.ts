/** Utilitários visuais para dados reais de produtos (lotes, variantes, stock). */

export function parseVariants(value: unknown): string[] {
    if (!value) return []

    let parsed: unknown = value

    if (typeof value === 'string') {
        try {
            parsed = JSON.parse(value)
        } catch {
            return value.trim() ? [value.trim()] : []
        }
    }

    if (Array.isArray(parsed)) {
        return parsed
            .map(item => {
                if (typeof item === 'string') return item.trim()
                if (item && typeof item === 'object') {
                    const record = item as Record<string, unknown>
                    if (record.key && record.valor) {
                        return `${String(record.key)}: ${String(record.valor)}`
                    }
                    if (record.key && record.value) {
                        return `${String(record.key)}: ${String(record.value)}`
                    }
                    return Object.entries(record)
                        .filter(([, entryValue]) => entryValue !== null && entryValue !== undefined)
                        .map(([key, entryValue]) => `${key}: ${String(entryValue)}`)
                        .join(', ')
                }
                return ''
            })
            .filter(Boolean)
    }

    if (parsed && typeof parsed === 'object') {
        return Object.entries(parsed as Record<string, unknown>)
            .filter(([, entryValue]) => entryValue !== null && entryValue !== undefined)
            .map(([key, entryValue]) => `${key}: ${String(entryValue)}`)
            .filter(Boolean)
    }

    return []
}

export const STOCK_REASON_LABELS: Record<string, string> = {
    PRODUCT_ENTRY: 'Entrada de produto',
    ORDER_CREATE: 'Venda em pedido',
    ORDER_CANCEL: 'Cancelamento de pedido',
    ADJUSTMENT: 'Ajuste de stock',
    DELIVERY_ASSIGN: 'Atribuição a entregador',
    DELIVERY_TRANSFER: 'Transferência de entregador',
    DELIVERY_RETURN: 'Devolução de entregador',
    DELIVERY_SALLE: 'Venda por entregador',
}

export function stockReasonLabel(reason?: string | null) {
    if (!reason) return 'Movimento de stock'
    return STOCK_REASON_LABELS[reason] || reason.replace(/_/g, ' ')
}

/**
 * Calcula os limites de alerta a partir da quantidade inicial:
 * stock baixo ≈ 10% (mínimo 1 un.) e stock médio ≈ 30% (pelo menos 1 un. acima do baixo).
 */
export function computeStockThresholds(quantity: number) {
    const safeQuantity = Math.max(
        0,
        Math.floor(Number.isFinite(quantity) ? quantity : 0)
    )
    const slowStock = Math.max(1, Math.floor(safeQuantity * 0.1))
    const middleStock = Math.max(slowStock + 1, Math.ceil(safeQuantity * 0.3))

    return { slowStock, middleStock }
}

export function stockTone(stock: number, slowStock: number, middleStock: number) {
    if (stock <= slowStock) {
        return {
            label: 'Stock baixo',
            description: 'Abaixo ou no limite mínimo definido para este produto.',
            badge: 'bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400',
            dot: 'bg-rose-500',
            bar: 'bg-rose-500',
        }
    }

    if (stock <= middleStock) {
        return {
            label: 'Stock médio',
            description: 'Ainda disponível, mas dentro do intervalo de atenção.',
            badge: 'bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400',
            dot: 'bg-amber-500',
            bar: 'bg-amber-500',
        }
    }

    return {
        label: 'Stock saudável',
        description: 'Acima do nível médio definido para este produto.',
        badge: 'bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400',
        dot: 'bg-emerald-500',
        bar: 'bg-emerald-500',
    }
}
