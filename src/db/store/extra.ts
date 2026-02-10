'use server'

import { prisma } from '@/lib/prisma'

export async function createStore(data: { name: string; description?: string; ownerId: string }) {
    return prisma.$transaction(async (tx) => {
        const store = await tx.store.create({ data: { name: data.name, description: data.description } })
        await tx.user.update({ where: { id: data.ownerId }, data: { role: 'STORE_OWNER', storeId: store.id } })
        await tx.balance.create({ data: { storeId: store.id, amount: 0 } })
        return store
    })
}

export async function updateStore(storeId: string, data: { name?: string; description?: string; isActive?: boolean }) {
    return prisma.store.update({ where: { id: storeId }, data })
}

export async function getStoreById(storeId: string) {
    return prisma.store.findUnique({ where: { id: storeId } })
}

export async function listStores() {
    return prisma.store.findMany({ orderBy: { createdAt: 'desc' } })
}

export async function disableStore(storeId: string) {
    return prisma.store.update({ where: { id: storeId }, data: { isActive: false } })
}