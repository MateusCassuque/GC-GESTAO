'use server'

import { prisma } from '@/lib/prisma'
import { IProduto, IProdutoCreate } from '@/types'

/* ======================================================
   📦 STOCK / PRODUCTS – SERVER ACTIONS
   ====================================================== */

/**
 * Criar produto
 * @author Mateus Cassuque
 */
export async function createProduct(dataRecevid: Omit<IProdutoCreate, 'images'>) {
    try {
        const { storeId, name, price, stock, categoryId, middleStock, slowStock, color, size, type, categoryName } = dataRecevid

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

        const returns = categoryId ? await prisma.product.create({ data }) : await prisma.productCategory.create({
            data: {
                storeId,
                name: categoryName || '',
                products: { create: { ...data } }
            }, include: { products: true }
        })
        return { success: true, data: returns.id }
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
export async function adjustStock(productId: string, amount: number, reason?: string) {
    if (amount === 0) return

    return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({
            where: { id: productId }
        })

        if (!product) throw new Error('Produto não encontrado')

        const newStock = product.stock + amount

        if (newStock < 0) {
            throw new Error('Stock insuficiente')
        }

        await tx.product.update({
            where: { id: productId },
            data: { stock: newStock }
        })

        // (opcional futuro)
        // tx.stockMovement.create(...)
        return { success: true }
    })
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
                isActive: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })

        return { success: true, data: pr }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar pedidos' }
    }
}

/**
 * Buscar produto por ID (valida loja)
 */
export async function getProductById(productId: string, storeId: string) {
    return prisma.product.findFirst({
        where: {
            id: productId,
            storeId
        }
    })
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