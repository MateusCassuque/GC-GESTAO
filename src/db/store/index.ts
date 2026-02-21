'use server'

import { prisma } from '@/lib/prisma'
import { IStore, IStoreCreate } from '@/types'

/* ======================================================
   🏪 STORE (TENANT) – SERVER ACTIONS
   ====================================================== */

/**
 * Criar loja. 
 * @description Normalmente chamada quando o OWNER se cadastra.
 * @author Mateus Cassuque
 * 
 * @returns
 * 
    name: string;
    id: string;
    createdAt: Date;
    description: string | null;
    isActive: boolean;
 */
export async function createStore(data: IStoreCreate, ownerId: string): Promise<IStore | Error> {
    return prisma.$transaction(async (tx) => {
        const store = await tx.store.create({
            data: {
                name: data.name,
                description: data.description,
                nif: data.nif,
                email: data.email,
                telefone: data.telefone,
                address: data.address,
            }
        })

        // Vincula o owner à loja
        await tx.user.update({
            where: { id: ownerId },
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
 * Atualizar dados da loja. 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function updateStore(storeId: string, data: { name?: string, description?: string, isActive?: boolean }) {
    return await prisma.store.update({
        where: { id: storeId },
        data
    })
}

/**
 * Buscar loja por ID. 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function getStoreById(storeId: string): Promise<IStore | Error> {
    try {
        const loja = await prisma.store.findUnique({
            where: { id: storeId }, include: { balances: true, productCategories: true, products: true, }
        })

        if (!loja) throw new Error('Loja não encontrada.')

        return loja
    } catch (error) {
        throw new Error('Error de Servidor')
    }
}

/**
 * Listar lojas (admin). 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function listStores() {
    return prisma.store.findMany({
        orderBy: { createdAt: 'desc' }
    })
}

/**
 * Desativar loja (soft lock). 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function disableStore(storeId: string) {
    return prisma.store.update({
        where: { id: storeId },
        data: { isActive: false }
    })
}
