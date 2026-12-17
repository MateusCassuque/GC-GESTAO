'use server'

import { prisma } from '@/lib/prisma'
import { IProduto, IProdutoCreate } from '@/types'
import { StockHistoryReason, StockHistoryType } from '@prisma/client'
import { checkPlanLimit } from '../plans'


/* ======================================================
   📦 STOCK / PRODUCTS – SERVER ACTIONS
   ====================================================== */

/**
 * Criar produto
 * @author Mateus Cassuque
 */
export async function createProduct(dataRecevid: Omit<IProdutoCreate, 'images'>) {
    try {
        const { name, price, stock, categoryId, storeId, middleStock, slowStock, variante: vBruto, categoryName, cost, expiryAt, description, type, size, color } = dataRecevid


        const plan = await checkPlanLimit(storeId)

        const count = await prisma.product.count({
            where: { storeId }
        })

        if (count >= plan.maxProducts) {
            throw new Error("Limite do plano atingido")
        }


        const variante = vBruto?.map((e: { key: string, valor: string }) => {
            return `${e.key}: ${e.valor}`
        })

        if (stock < 0) throw new Error('Stock inválido')
        if (price < 0) throw new Error('Preço inválido')

        const data = {
            storeId,
            name,
            price,
            stock,
            categoryId,
            isActive: true,
            middleStock,
            slowStock,
            description,
            type,
            size,
            color
        }

        const response = await prisma.$transaction(async (tx) => {
            const category = categoryId ? { id: categoryId } : await tx.productCategory.create({
                data: {
                    storeId,
                    name: categoryName || '',
                }, select: { id: true }
            })

            const product = await tx.product.create({ data: { ...data, categoryId: category.id } })

            const lot = await tx.lot.create({
                data: {
                    productId: product.id,
                    quantity: stock,
                    unitCost: cost,
                    sallerPrice: price,
                    variante,
                    expiryAt
                }
            })

            await tx.stockHistory.create({
                data: {
                    productId: product.id,
                    quantity: stock,
                    lotId: lot.id,
                    type: 'IN',
                    reason: 'PRODUCT_ENTRY'
                }
            })

            return product

        })

        return { success: true, data: response }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Produto não registrado, algo correu mal.' }
    }
}

/**
 * Atualizar produto (nome, preço, status)
 */
export async function updateProduct(productId: string, data: Partial<IProdutoCreate>) {
    try {
        if (data.price !== undefined && data.price < 0) {
            throw new Error('Preço inválido')
        }

        const res = await prisma.product.update({
            where: { id: productId },
            data: {
                ...data,
            }
        })

        return { success: true, data: res }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao actualizar Produto' }

    }
}

/**
 * Ajustar stock manualmente
 * amount > 0 = entrada
 * amount < 0 = saída
 */
interface ajustdata {
    lotId?: string
    imageUrl?: string
    type: 'ENTRY' | 'ADJUSTMENT_IN' | 'ADJUSTMENT_OUT'

    unitCost?: number
    expiryAt?: Date

    newPrice?: number

    variante?: any
}
export async function adjustStock(productId: string, quantity: number, data: ajustdata) {
    const { lotId, unitCost, expiryAt, newPrice, variante, type, imageUrl } = data
    const formatedQuantity = type === 'ADJUSTMENT_OUT' ? quantity * -1 : quantity
    try {
        const validade = expiryAt ? new Date(expiryAt).toISOString() : null
        if (formatedQuantity === 0) {
            throw new Error('Quantidade inválida')
        }

        return prisma.$transaction(async (tx) => {
            const product = await tx.product.findUnique({
                where: { id: productId }
            })

            if (!product) throw new Error('Produto não encontrado')

            const newStock = product.stock + formatedQuantity

            if (newStock < 0) {
                throw new Error('Stock insuficiente')
            }

            await tx.product.update({
                where: { id: productId },
                data: { stock: { increment: formatedQuantity }, price: newPrice ? newPrice : product.price }
            })

            // Actualizar ou registrar Lot
            const lot = lotId ? await tx.lot.update({
                where: {
                    id: lotId
                },
                data: {
                    quantity: { increment: formatedQuantity },
                    sallerPrice: newPrice ? newPrice : undefined,
                    unitCost
                }
            }) : await tx.lot.create({
                data: {
                    productId: product.id,
                    quantity: formatedQuantity,
                    unitCost: unitCost || 0,
                    expiryAt: validade,
                    sallerPrice: newPrice,
                    variante: JSON.stringify(variante),
                    imageUrl
                }
            })


            await tx.stockHistory.create({
                data: {
                    productId: product.id,
                    lotId: lot.id,
                    type: formatedQuantity > 0 ? StockHistoryType.IN : StockHistoryType.OUT,
                    reason: formatedQuantity > 0 ? StockHistoryReason.PRODUCT_ENTRY : StockHistoryReason.ADJUSTMENT,
                    quantity: formatedQuantity
                }
            })

            return { success: true }
        })
    } catch (error) {
        return { success: false, error: (error as Error).message || "Erro ao Ajustar stock" }
    }
}

/**
 * Remover produto (soft delete)
 */
export async function disableProduct(productId: string) {
    const product = await prisma.product.findUnique({ where: { id: productId } })

    if (!product) throw new Error('Produto não encontrado!')

    return prisma.product.update({
        where: { id: productId },
        data: {
            isActive: product.isActive ? false : true
        }
    })
}

/**
 * Listar produtos da loja
 */
export async function listProducts(storeId: string) {
    try {


        const pr = await prisma.product.findMany({
            where: {
                storeId,
                // isActive: true
            },
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                lots: { orderBy: { createdAt: 'asc' } },
                category: true,
                productImages: { orderBy: { position: 'asc' } }
            }
        })

        for (const p of pr) {
            await prisma.lot.updateMany({
                where: { sallerPrice: null, productId: p.id }, data: {
                    sallerPrice: p?.price || 0
                }
            })
        }

        return { success: true, data: pr }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar pedidos' }
    }
}

/**
 * Buscar produto por ID (valida loja)
 */
export async function getProductById(productId: string) {
    try {
        const product = await prisma.product.findUnique({
            where: {
                id: productId,
            }, include: {
                lots: {
                    // where: { quantity: { gt: 0 } },
                    orderBy: { createdAt: 'asc' },
                    include: {
                        stockHistories: { orderBy: { createdAt: 'desc' } },
                        deliveryStocks: {
                            orderBy: { createdAt: 'desc' },
                            where: { quantityRemaining: { gt: 0 } },
                            include: {
                                deliveryMan: { select: { id: true, name: true } }
                            }
                        }
                    }
                },
                category: true,
                reviews: true,
                productImages: true,
            }
        })
        return { success: true, data: product }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar dados' }
    }
}

/**
 * Baixar stock automaticamente (usado em pedidos)
 */
export async function decreaseStock(productId: string, quantity: number) {
    if (quantity <= 0) throw new Error('Quantidade inválida')

    return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({
            where: { id: productId }
        })

        if (!product) throw new Error('Produto não encontrado')

        if (product.stock < quantity) {
            throw new Error(`Stock insuficiente: ${product.name}`)
        }

        await tx.product.update({
            where: { id: productId },
            data: {
                stock: { decrement: quantity }
            }
        })
    })
}

/**
 * Produtos com stock baixo (alerta)
 */
export async function getLowStockProducts(storeId: string, threshold = 5) {
    return prisma.product.findMany({
        where: {
            storeId,
            stock: { lte: threshold },
            isActive: true
        },
        orderBy: {
            stock: 'asc'
        }
    })
}

/**
 * Filtrar por categóri
 */
export async function listProductsByCategory(storeId: string, categoryId: string) {
    return prisma.product.findMany({
        where: {
            storeId,
            categoryId,
            isActive: true
        }
    })
}
