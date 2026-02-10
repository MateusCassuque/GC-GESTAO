'use server'

import { prisma } from '@/lib/prisma'

/* ======================================================
   🏪 STORE (TENANT) – SERVER ACTIONS
   ====================================================== */

/**
 * Criar loja
 * Normalmente chamada quando o OWNER se cadastra
 */
export async function createStore(data: {
    name: string
    description?: string
    ownerId: string
}) {
    return prisma.$transaction(async (tx) => {
        const store = await tx.store.create({
            data: {
                name: data.name,
                description: data.description
            }
        })

        // Vincula o owner à loja
        await tx.user.update({
            where: { id: data.ownerId },
            data: {
                role: 'STORE_OWNER',
                storeId: store.id
            }
        })

        // Cria balance inicial
        await tx.balance.create({
            data: {
                storeId: store.id,
                amount: 0
            }
        })

        return store
    })
}

/**
 * Atualizar dados da loja
 */
export async function updateStore(
    storeId: string,
    data: {
        name?: string
        description?: string
        isActive?: boolean
    }
) {
    return prisma.store.update({
        where: { id: storeId },
        data
    })
}

/**
 * Buscar loja por ID
 */
export async function getStoreById(storeId: string) {
    return prisma.store.findUnique({
        where: { id: storeId }
    })
}

/**
 * Listar lojas (admin)
 */
export async function listStores() {
    return prisma.store.findMany({
        orderBy: { createdAt: 'desc' }
    })
}

/**
 * Desativar loja (soft lock)
 */
export async function disableStore(storeId: string) {
    return prisma.store.update({
        where: { id: storeId },
        data: { isActive: false }
    })
}
