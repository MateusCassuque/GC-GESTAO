'use server'

import { prisma } from '@/lib/prisma'
import { IProduto, IProdutoCreate } from '@/types'
import { StockHistoryReason, StockHistoryType } from '@prisma/client'


/* ======================================================
   📦 STOCK / PRODUCTS – SERVER ACTIONS
   ====================================================== */

/**
 * Criar produto
 * @author Mateus Cassuque
 */
export async function createProduct(dataRecevid: Omit<IProdutoCreate, 'images'>) {
    try {
        const { name, price, stock, categoryId, storeId, middleStock, slowStock, color, size, type, categoryName, cost, expiryAt } = dataRecevid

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
            color,
            size,
            type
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
        return { success: false, error: 'Produto não registrado, algo correu mal.' }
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
        return { success: false, error: 'Erro ao actualizar Produto' }

    }
}

/**
 * Ajustar stock manualmente
 * amount > 0 = entrada
 * amount < 0 = saída
 */
export async function adjustStock(productId: string, quantity: number, lotId?: string, unitCost?: number, expiryAt?: Date, newPrice?: number) {
    try {
        const validade = expiryAt ? new Date(expiryAt).toISOString() : null
        if (quantity === 0) {
            throw new Error('Quantidade inválida')
        }

        return prisma.$transaction(async (tx) => {
            const product = await tx.product.findUnique({
                where: { id: productId }
            })

            if (!product) throw new Error('Produto não encontrado')

            const newStock = product.stock + quantity

            if (newStock < 0) {
                throw new Error('Stock insuficiente')
            }

            await tx.product.update({
                where: { id: productId },
                data: { stock: { increment: quantity }, price: newPrice ? newPrice : product.price }
            })

            // Actualizar ou registrar Lot
            const lot = lotId ? await tx.lot.update({
                where: {
                    id: lotId
                },
                data: {
                    quantity: { increment: quantity }
                }
            }) : await tx.lot.create({
                data: {
                    productId: product.id,
                    quantity,
                    unitCost: unitCost || 0,
                    expiryAt: validade
                }
            })


            await tx.stockHistory.create({
                data: {
                    productId: product.id,
                    lotId: lot.id,
                    type: StockHistoryType.IN,
                    reason: quantity > 0 ? StockHistoryReason.PRODUCT_ENTRY : StockHistoryReason.ADJUSTMENT,
                    quantity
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
    return prisma.product.update({
        where: { id: productId },
        data: {
            isActive: false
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
            include: { lots: { orderBy: { createdAt: 'asc' } }, }
        })

        return { success: true, data: pr }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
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
                        deliveryStocks: { orderBy: { createdAt: 'desc' }, where: { quantityRemaining: { gt: 0 } } }
                    }
                }
            }
        })
        // console.log(product?.lots[0].stockHistories)
        return { success: true, data: product }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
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


/**
 * busca avancada / marktplace
 * @author Mateus Cassuque
 */
export interface propsSearch { query?: string, minPrice?: number, maxPrice?: number, category?: string, sort?: string }
export async function searchProducts({ query, minPrice, maxPrice, category, sort }: propsSearch) {
    try {
        const products = await prisma.product.findMany({
            where: {
                AND: [

                    query
                        ? {
                            name: {
                                contains: query,
                                mode: "insensitive"
                            }
                        }
                        : {},

                    category
                        ? { category: { name: category } }
                        : {},

                    minPrice
                        ? { price: { gte: minPrice } }
                        : {},

                    maxPrice
                        ? { price: { lte: maxPrice } }
                        : {}

                ],
                isActive: true,
                stock: { gt: 0 }
            },

            orderBy:
                sort === "price_asc"
                    ? { price: "asc" }
                    : sort === "price_desc"
                        ? { price: "desc" }
                        : { createdAt: "desc" }

        })
        return { success: true, data: products }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}


/**
 * busca produto por id para o cliente
 * @author Mateus Cassuque
 */
export async function GetProductId(id: string) {
    try {
        const product = await prisma.product.findUnique({
            where: { id },
        })
        return { success: true, data: product }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}