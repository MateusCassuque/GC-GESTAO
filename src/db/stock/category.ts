'use server'

import { prisma } from '@/lib/prisma'

/* ======================================================
   🗂️ PRODUCT CATEGORIES – SERVER ACTIONS
   ====================================================== */

/**
 * Criar categoria
 */
export async function createCategory(
    storeId: string,
    name: string
) {
    return prisma.productCategory.create({
        data: { storeId, name }
    })
}

/**
 * Atualizar categoria
 */
export async function updateCategory(
    categoryId: string,
    name: string
) {
    return prisma.productCategory.update({
        where: { id: categoryId },
        data: { name }
    })
}

/**
 * Desativar categoria (soft delete)
 */
export async function disableCategory(categoryId: string) {
    return prisma.productCategory.update({
        where: { id: categoryId },
        data: { isActive: false }
    })
}

/**
 * Listar categorias da loja
 */
export async function listCategories(storeId: string) {
    return prisma.productCategory.findMany({
        where: {
            storeId,
            isActive: true
        },
        orderBy: {
            name: 'asc'
        }
    })
}
