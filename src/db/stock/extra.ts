'use server'

import { prisma } from '@/lib/prisma'

export async function createProduct(data: { storeId: string; name: string; price: number; stock: number; categoryId?: string }) {
    if (data.stock < 0) throw new Error('Stock inválido')
    if (data.price < 0) throw new Error('Preço inválido')
    return prisma.product.create({ data: { ...data, isActive: true } })
}

export async function updateProduct(productId: string, data: { name?: string; price?: number; isActive?: boolean; categoryId?: string }) {
    if (data.price !== undefined && data.price < 0) throw new Error('Preço inválido')
    return prisma.product.update({ where: { id: productId }, data })
}

export async function adjustStock(productId: string, amount: number, reason?: string) {
    if (amount === 0) return
    return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({ where: { id: productId } })
        if (!product) throw new Error('Produto não encontrado')
        const newStock = product.stock + amount
        if (newStock < 0) throw new Error('Stock insuficiente')
        await tx.product.update({ where: { id: productId }, data: { stock: newStock } })
        return { success: true }
    })
}

export async function disableProduct(productId: string) {
    return prisma.product.update({ where: { id: productId }, data: { isActive: false } })
}

export async function listProducts(storeId: string) {
    return prisma.product.findMany({ where: { storeId, isActive: true }, orderBy: { createdAt: 'desc' } })
}

export async function getProductById(productId: string, storeId: string) {
    return prisma.product.findFirst({ where: { id: productId, storeId } })
}

export async function decreaseStock(productId: string, quantity: number) {
    if (quantity <= 0) throw new Error('Quantidade inválida')
    return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({ where: { id: productId } })
        if (!product) throw new Error('Produto não encontrado')
        if (product.stock < quantity) throw new Error(`Stock insuficiente: ${product.name}`)
        await tx.product.update({ where: { id: productId }, data: { stock: { decrement: quantity } } })
    })
}

export async function getLowStockProducts(storeId: string, threshold = 5) {
    return prisma.product.findMany({ where: { storeId, stock: { lte: threshold }, isActive: true }, orderBy: { stock: 'asc' } })
}