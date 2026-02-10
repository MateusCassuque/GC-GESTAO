'use server'

import { prisma } from '@/lib/prisma'

export async function createCategory(storeId: string, name: string) {
    return prisma.productCategory.create({ data: { storeId, name } })
}

export async function updateCategory(categoryId: string, name: string) {
    return prisma.productCategory.update({ where: { id: categoryId }, data: { name } })
}

export async function disableCategory(categoryId: string) {
    return prisma.productCategory.update({ where: { id: categoryId }, data: { isActive: false } })
}

export async function listCategories(storeId: string) {
    return prisma.productCategory.findMany({ where: { storeId, isActive: true }, orderBy: { name: 'asc' } })
}