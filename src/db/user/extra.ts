'use server'

import { prisma } from '@/lib/prisma'

export async function createStoreUser(data: { name: string; email: string; password: string; role: 'STORE_STAFF' | 'DELIVERY'; storeId: string }) {
    return prisma.user.create({ data })
}

export async function updateUser(userId: string, data: { name?: string; role?: 'STORE_OWNER' | 'STORE_STAFF' | 'DELIVERY'; isActive?: boolean }) {
    return prisma.user.update({ where: { id: userId }, data })
}

export async function listStoreUsers(storeId: string) {
    return prisma.user.findMany({ where: { storeId }, orderBy: { createdAt: 'desc' } })
}

export async function getUserById(userId: string, storeId: string) {
    return prisma.user.findFirst({ where: { id: userId, storeId } })
}

export async function disableUser(userId: string) {
    return prisma.user.update({ where: { id: userId }, data: { role: 'CUSTOMER', storeId: null } })
}