'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { UserRole, UserStatus } from '@prisma/client'
import { checkPlanLimit } from '../plans'

/* ======================================================
   👤 USERS & ROLES – SERVER ACTIONS
   ====================================================== */

export interface IUserData {
    name: string
    fileId?: string
    image?: string
    address?: string
    telefone?: string
    email?: string
    role: UserRole
    password?: string | null
}

/**
 * Criar utilizador interno da loja (STAFF ou DELIVERY). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function createStoreUser(storeId: string, data: IUserData) {
    try {
        const session = await auth()

        const plan = await checkPlanLimit(storeId)

        const count = await prisma.user.count({
            where: { storeId, role: { not: 'CUSTOMER' } }
        })

        if (count >= plan.maxUsers) {
            throw new Error("Limite do plano atingido")
        }

        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER')) return { success: false, error: 'Erro usuário não autorizado' }

        const user = await prisma.$transaction(async (usr) => {
            const newUser = await usr.user.create({
                data: {
                    name: data.name,
                    email: data.email || `${Date.now()}@temp.com`,
                    role: data.role,
                    address: data.address,
                    telefone: data.telefone,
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
                        userId: newUser.id,
                        storeId
                    }
                })
            } else if (data.role === 'DELIVERY') {
                await usr.deliveryMan.create({
                    data: {
                        name: data.name,
                        userId: newUser.id,
                    }
                })
            }

            return newUser
        })
        return { success: true, data: user }
    } catch (error) {
        console.log(error)
        return { success: false, error: (error as Error).message || 'Erro ao registrar pessoal, Email já existe' }
    }
}

/**
 * Atualizar utilizador. 
 * @author Mateus Cassuque
 * @returns 
 */
export async function updateUser(userId: string, data: Partial<IUserData>) {
    try {
        const updateData: {
            name?: string
            address?: string
            telefone?: string
            email?: string
            role?: UserRole
            password?: string | null
            image?: string
            fileId?: string
        } = {}

        if (data.name !== undefined) updateData.name = data.name
        if (data.address !== undefined) updateData.address = data.address
        if (data.telefone !== undefined) updateData.telefone = data.telefone
        if (data.image !== undefined) updateData.image = data.image
        if (data.fileId !== undefined) updateData.fileId = data.fileId
        if (typeof data.email === 'string' && data.email.trim()) {
            updateData.email = data.email.trim().toLowerCase()
        }
        if (data.role !== undefined) updateData.role = data.role
        if (typeof data.password === 'string' && data.password.length > 0) {
            updateData.password = data.password
        }

        if (Object.keys(updateData).length === 0) {
            return { success: false, error: 'Nenhum dado para actualizar' }
        }

        const usr = await prisma.$transaction(async (tx) => {
            const updated = await tx.user.update({
                where: { id: userId },
                data: updateData,
            })

            if (updateData.name !== undefined) {
                await tx.customer.updateMany({
                    where: { userId },
                    data: { name: updateData.name },
                })
                await tx.deliveryMan.updateMany({
                    where: { userId },
                    data: { name: updateData.name },
                })
            }

            // Mantém os perfis específicos de função sincronizados quando a
            // função é alterada (cliente <-> entregador).
            if (updateData.role === 'CUSTOMER' && updated.storeId) {
                await tx.customer.upsert({
                    where: { userId },
                    update: { name: updated.name },
                    create: {
                        name: updated.name,
                        userId,
                        storeId: updated.storeId,
                    },
                })
            }

            if (updateData.role === 'DELIVERY') {
                await tx.deliveryMan.upsert({
                    where: { userId },
                    update: { name: updated.name },
                    create: {
                        name: updated.name,
                        userId,
                    },
                })
            }

            return updated
        })

        return { success: true, data: usr }
    } catch (error) {
        return {
            success: false,
            error: (error as Error).message || 'Ocorreu um erro ao actualizar o usuário',
        }
    }
}

/**
 * Listar utilizadores da loja. 
 * @author Mateus Cassuque
 * @returns users: IUsers
 */
export async function listStoreUsers(storeId: string, type?: string, status?: string) {
    try {
        const where = {
            storeId,
            role: type as UserRole || undefined,
            status: status as UserStatus || undefined
        }

        const users = await prisma.user.findMany({
            where,
            orderBy: { createdAt: 'desc' },

        })
        // console.table(users)
        return { success: true, data: users }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
    }
}

/**
 * Buscar utilizador por ID (com segurança). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function getUserById(userId: string) {
    try {
        const orderInclude = {
            customer: {
                include: {
                    user: {
                        select: {
                            telefone: true,
                            address: true,
                        },
                    },
                },
            },
            items: {
                include: {
                    product: {
                        select: { name: true, id: true },
                    },
                },
            },
            delivery: {
                include: {
                    deliveryMan: {
                        select: { id: true, name: true },
                    },
                },
            },
        }

        const user = await prisma.user.findFirst({
            where: {
                id: userId,
            },
            include: {
                store: {
                    select: { id: true, name: true },
                },
                customer: {
                    include: {
                        orders: {
                            orderBy: { createdAt: 'desc' },
                            include: orderInclude,
                        },
                    },
                },
                deliveryMan: {
                    include: {
                        deliveries: {
                            orderBy: { createdAt: 'desc' },
                            include: {
                                orders: {
                                    include: orderInclude,
                                },
                            },
                        },
                    },
                },
                // Encomendas registadas por este utilizador (vendedor/equipa).
                orders: {
                    orderBy: { createdAt: 'desc' },
                    include: orderInclude,
                },
            },
        })
        return { success: true, data: user }

    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }

    }
}

/**
 * Remover utilizador da loja (soft). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function disableUser(userId: string) {
    try {
        const usr = await prisma.user.update({
            where: { id: userId },
            data: {
                status: 'BLOQUEADO'
                // role: 'CUSTOMER',
                // storeId: null
            }
        })

        return { success: true, date: usr }
    } catch (error) {
        return { success: true, error: 'Error ao buscar dado' }

    }
}

/**
 * Enable utilizador da loja (soft). 
 * @author Mateus Cassuque
 * @returns 
 */
export async function EnableUser(userId: string) {
    try {
        const usr = await prisma.user.update({
            where: { id: userId },
            data: {
                status: 'ACTIVO'
                // role: 'CUSTOMER',
                // storeId: null
            }
        })

        return { success: true, date: usr }
    } catch (error) {
        return { success: true, error: 'Error ao buscar dado' }

    }
}
