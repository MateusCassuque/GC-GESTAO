import type { IProduto, Lot } from '@/types'
import { parseVariants } from '../../components/product-utils'

export interface ProductMovement {
    id: string
    type: string
    reason: string
    quantity: number
    createdAt: Date | string
    lotId?: string | null
    orderId?: string | null
}

export interface ProductDeliveryRow {
    id: string
    deliveryManId: string
    deliveryManName?: string | null
    lotId?: string | null
    quantityAssigned: number
    quantityRemaining: number
    quantitySold: number
    status: string
    createdAt: Date | string
}

export interface ProductCourierSummary {
    deliveryManId: string
    deliveryManName?: string | null
    remaining: number
    assigned: number
    sold: number
    lots: number
}

export interface LotBreakdown {
    entered: number
    sold: number
    soldValue: number
    deliveryUnits: number
    totalCost: number
    variants: string[]
    remainingRatio: number
}

export interface ProductMetrics {
    lotsCount: number
    stockValue: number
    averageCost: number
    inventoryCost: number
    hasCost: boolean
    totalEntered: number
    totalSold: number
    soldValue: number
    deliveryUnits: number
    deliveryMenCount: number
    couriers: ProductCourierSummary[]
    deliveries: ProductDeliveryRow[]
    movements: ProductMovement[]
    reviewsCount: number
    averageRating: number
}

export function getLotBreakdown(lot: Lot, price: number): LotBreakdown {
    const histories = lot.stockHistories || []

    const entered = histories
        .filter(history => history.type === 'IN' && history.reason === 'PRODUCT_ENTRY')
        .reduce((total, history) => total + Math.max(history.quantity, 0), 0)

    const totalIn = histories
        .filter(history => history.type === 'IN')
        .reduce((total, history) => total + Math.max(history.quantity, 0), 0)

    const sold = Math.abs(
        histories
            .filter(history => history.type === 'OUT' && history.reason === 'ORDER_CREATE')
            .reduce((total, history) => total + history.quantity, 0)
    )

    const deliveryUnits = (lot.deliveryStocks || []).reduce(
        (total, delivery) => total + Math.max(delivery.quantityRemaining, 0),
        0
    )

    const entryForCost = entered > 0 ? entered : totalIn > 0 ? totalIn : Math.max(lot.quantity, 0)
    const totalCost = lot.unitCost * entryForCost

    const remainingRatio =
        entered > 0
            ? Math.min(100, Math.max(0, (Math.max(lot.quantity, 0) / entered) * 100))
            : 0

    return {
        entered,
        sold,
        soldValue: sold * price,
        deliveryUnits,
        totalCost,
        variants: parseVariants((lot as { variante?: unknown }).variante),
        remainingRatio,
    }
}

export function computeProductMetrics(product: IProduto): ProductMetrics {
    const lots = product.lots || []
    const price = product.price || 0

    const movements: ProductMovement[] = []
    const deliveries: ProductDeliveryRow[] = []

    let totalEntered = 0
    let totalSold = 0
    let weightedCost = 0
    let weightedQuantity = 0

    for (const lot of lots) {
        const breakdown = getLotBreakdown(lot, price)
        totalEntered += breakdown.entered
        totalSold += breakdown.sold

        const histories = lot.stockHistories || []
        const totalIn = histories
            .filter(history => history.type === 'IN')
            .reduce((total, history) => total + Math.max(history.quantity, 0), 0)
        const costQuantity =
            breakdown.entered > 0
                ? breakdown.entered
                : totalIn > 0
                  ? totalIn
                  : Math.max(lot.quantity, 0)

        if (costQuantity > 0) {
            weightedCost += lot.unitCost * costQuantity
            weightedQuantity += costQuantity
        }

        for (const history of histories) {
            movements.push({
                id: history.id,
                type: history.type,
                reason: history.reason,
                quantity: history.quantity,
                createdAt: history.createdAt,
                lotId: history.lotId || lot.id,
                orderId: history.orderId,
            })
        }

        for (const delivery of lot.deliveryStocks || []) {
            const deliveryWithMan = delivery as typeof delivery & {
                deliveryMan?: { id?: string | null; name?: string | null } | null
            }
            deliveries.push({
                id: delivery.id,
                deliveryManId: delivery.deliveryManId,
                deliveryManName: deliveryWithMan.deliveryMan?.name ?? null,
                lotId: delivery.lotId || lot.id,
                quantityAssigned: delivery.quantityAssigned,
                quantityRemaining: delivery.quantityRemaining,
                quantitySold: delivery.quantitySold,
                status: delivery.status,
                createdAt: delivery.createdAt,
            })
        }
    }

    movements.sort(
        (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    const courierMap = new Map<string, ProductCourierSummary>()
    for (const delivery of deliveries) {
        const existing = courierMap.get(delivery.deliveryManId) || {
            deliveryManId: delivery.deliveryManId,
            deliveryManName: delivery.deliveryManName ?? null,
            remaining: 0,
            assigned: 0,
            sold: 0,
            lots: 0,
        }
        if (!existing.deliveryManName && delivery.deliveryManName) {
            existing.deliveryManName = delivery.deliveryManName
        }
        existing.remaining += delivery.quantityRemaining
        existing.assigned += delivery.quantityAssigned
        existing.sold += delivery.quantitySold
        existing.lots += 1
        courierMap.set(delivery.deliveryManId, existing)
    }

    const couriers = Array.from(courierMap.values()).sort(
        (a, b) => b.remaining - a.remaining
    )

    const averageCost = weightedQuantity > 0 ? weightedCost / weightedQuantity : 0
    const inventoryCost = averageCost * product.stock
    const stockValue = price * product.stock

    const reviews = product.reviews || []
    const averageRating =
        reviews.length > 0
            ? reviews.reduce((total, review) => total + review.rating, 0) /
              reviews.length
            : 0

    return {
        lotsCount: lots.length,
        stockValue,
        averageCost,
        inventoryCost,
        hasCost: weightedQuantity > 0,
        totalEntered,
        totalSold,
        soldValue: totalSold * price,
        deliveryUnits: deliveries.reduce(
            (total, delivery) => total + delivery.quantityRemaining,
            0
        ),
        deliveryMenCount: couriers.length,
        couriers,
        deliveries,
        movements,
        reviewsCount: reviews.length,
        averageRating,
    }
}
