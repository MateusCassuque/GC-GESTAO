'use server'

import { prisma } from '@/lib/prisma'

/* ======================================================
   👤 USERS & ROLES – SERVER ACTIONS
   ====================================================== */

/**
 * Criar utilizador interno da loja (STAFF ou DELIVERY). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function createStoreUser(data: {
    name: string
    fone: string
    email: string
    password: string
    role: 'STORE_STAFF' | 'DELIVERY'
    storeId: string
}) {
    return prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: data.password,
            role: data.role,
            storeId: data.storeId,
            fone: data.fone
        }
    })
}

/**
 * Atualizar utilizador. 
 * @author Mateus Cassuque
 * @returns 
 */
export async function updateUser(
    userId: string,
    data: {
        name?: string
        role?: 'STORE_OWNER' | 'STORE_STAFF' | 'DELIVERY'
        isActive?: boolean
    }
) {
    return prisma.user.update({
        where: { id: userId },
        data
    })
}

/**
 * Listar utilizadores da loja. 
 * @author Mateus Cassuque
 * @returns 
 */
export async function listStoreUsers(storeId: string) {
    return prisma.user.findMany({
        where: { storeId:storeId },
        orderBy: { createdAt: 'desc' }
    })
}

/**
 * Buscar utilizador por ID (com segurança). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function getUserById(userId: string) {
    return prisma.user.findFirst({
        where: {
            id: userId,
        }
    })
}

/**
 * Remover utilizador da loja (soft). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function disableUser(userId: string) {
    return prisma.user.update({
        where: { id: userId },
        data: {
            role: 'CUSTOMER',
            storeId: null
        }
    })
}