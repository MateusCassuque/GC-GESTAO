'use server'

import { prisma } from '@/lib/prisma'
import { UserRole } from '@prisma/client'

/* ======================================================
   👤 USERS & ROLES – SERVER ACTIONS
   ====================================================== */

export interface IUserData {
    name: string
    address?: string
    telefone?: string
    email: string
    role: UserRole
}

/**
 * Criar utilizador interno da loja (STAFF ou DELIVERY). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function createStoreUser(storeId: string, data: IUserData) {
    try {
        const user = prisma.$transaction(async (usr) => {
            const newUser = await usr.user.create({
                data: {
                    name: data.name,
                    email: data.email,
                    role: data.role,
                    storeId,
                }, include: {
                    deliveryMan: true,
                    customer: true
                }
            })

            if (data.role === 'CUSTOMER') {
                await usr.customer.create({
                    data: {
                        name: data.name,
                        address: data.address,
                        telefone: data.telefone,
                        userId: newUser.id,
                        storeId
                    }
                })
            } else if (data.role === 'DELIVERY') {
                await usr.deliveryMan.create({
                    data: {
                        address: data.address,
                        telefone: data.telefone,
                        userId: newUser.id,
                    }
                })
            }

            return newUser
        })
        return { success: true, data: user }
    } catch (error) {
        console.log(error)
        return { success: false, error: 'Erro ao registrar pessoal, Email já existe' }
    }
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
    const users= await prisma.user.findMany({
        where: { storeId },
        orderBy: { createdAt: 'desc' }
    })
    // console.table(users)
    return users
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