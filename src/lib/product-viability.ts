/**
 * Cálculo de viabilidade de um produto.
 *
 * Os custos adicionais (impostos, frete, marketing e outros) são valores
 * totais do lote e são rateados pela quantidade de unidades.
 */

export interface ProductViabilityInput {
    /** Custo base de aquisição/produção por unidade. */
    cost: number
    /** Preço de venda por unidade. */
    price: number
    /** Quantidade usada para ratear os custos adicionais. */
    quantity: number
    taxes?: number
    freight?: number
    marketing?: number
    others?: number
}

export interface ProductViabilityResult {
    cost: number
    price: number
    quantity: number
    extrasTotal: number
    unitCost: number
    totalCost: number
    unitProfit: number
    totalProfit: number
    /** Margem de lucro sobre o preço de venda, em percentagem. */
    margin: number
}

export function roundMoney(value: number) {
    return Math.round((value + Number.EPSILON) * 100) / 100
}

const toPositiveOrZero = (value: number | undefined) =>
    typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0

export function computeProductViability(
    input: ProductViabilityInput
): ProductViabilityResult {
    const quantity =
        Number.isFinite(input.quantity) && input.quantity > 0
            ? input.quantity
            : 1
    const cost = toPositiveOrZero(input.cost)
    const price = toPositiveOrZero(input.price)
    const extrasTotal = roundMoney(
        toPositiveOrZero(input.taxes) +
            toPositiveOrZero(input.freight) +
            toPositiveOrZero(input.marketing) +
            toPositiveOrZero(input.others)
    )

    const unitCost = roundMoney(cost + extrasTotal / quantity)
    const totalCost = roundMoney(unitCost * quantity)
    const unitProfit = roundMoney(price - unitCost)
    const totalProfit = roundMoney(unitProfit * quantity)
    const margin = price > 0 ? ((price - unitCost) / price) * 100 : 0

    return {
        cost,
        price,
        quantity,
        extrasTotal,
        unitCost,
        totalCost,
        unitProfit,
        totalProfit,
        margin,
    }
}
