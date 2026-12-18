'use server'

import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { generateSlug } from '@/lib/slug'
import { IStore, IStoreCreate } from '@/types'
import { addDays, addMonths, addWeeks } from 'date-fns'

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
export async function createStore(data: IStoreCreate, ownerId: string) {
    try {
        const session = await auth()
        const hoje = new Date()


        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER')) return { success: false, error: 'Erro usuário não autorizado' }

        const plan = await prisma.plan.findFirst({
            where: { id: data.planId }
        })

        if (!plan) return { success: true, data: 'Erro ao criar loja🏪' }

        const str = await prisma.$transaction(async (tx) => {
            const slug = await generateSlug(data.name || '')

            const store = await tx.store.create({
                data: {
                    name: data.name,
                    description: data.description,
                    nif: data.nif,
                    email: data.email,
                    telefone: data.telefone,
                    address: data.address,
                    slug,
                    isActive: false,
                    subscriptions: {
                        create: {
                            planId: plan.id,
                            currentPeriodEnd: hoje,
                            status: 'PAST_DUE'
                        }
                    }
                }
            })

            const payment = await tx.payment.create({
                data: {
                    storeId: store.id,
                    amount: plan.price,
                    status: 'PENDING',
                    reference: '935044500'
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

            await tx.notification.create({
                data: {
                    storeId: store.id,
                    title: `Pagamento Pendente`,
                    message: `Pedido de activação do plano ${plan.name}, confirma o pagamento, após finalizar a transação.`,
                    link: `/payments/${payment.id}`,
                }
            })

            await tx.notification.create({
                data: {
                    isAdmin: true,
                    title: `Nova Loja`,
                    message: `Uma nova loja foi registrado,${store.name}.`,
                    link: `/admin/stores/${store.slug}`,
                }
            })

            return store
        })
        return { success: true, data: str }
    } catch (error) {
        return { success: true, data: 'Erro ao criar loja🏪' }
    }
}

/**
 * Atualizar dados da loja. 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function updateStore(storeId: string, data: Partial<IStoreCreate>) {
    try {
        const session = await auth()

        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER')) return { success: false, error: 'Erro usuário não autorizado' }

        const str = await prisma.store.update({
            where: { id: storeId },
            data
        })

        return { success: true, data: str }
    } catch (error) {
        return { success: true, error: 'Erro ao actualizar Loja🏪' }
    }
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
 * Buscar loja por ID. 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function getStoreBySlug(slug: string) {
    try {
        const loja = await prisma.store.findFirst({
            where: { slug },
            include: {
                balances: true,
                productCategories: {
                    where: { isActive: true },
                    orderBy: { name: 'asc' },
                },
                products: {
                    where: { isActive: true },
                    orderBy: { createdAt: 'desc' },
                    include: {
                        productImages: { orderBy: { position: 'asc' } },
                        category: { select: { id: true, name: true } },
                        lots: {
                            where: { quantity: { gt: 0 } },
                            orderBy: { expiryAt: 'asc' },
                        },
                    },
                },
                subscriptions: { include: { plan: true } },
            },
        })

        if (!loja) throw new Error('Loja 🏪 não encontrada.')

        return loja
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar loja🏪' }

    }
}

/**
 * Listar lojas (admin). 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function listStores() {
    try {
        const session = await auth()

        if (!session?.user || !(session.user.role === 'ADMIN' || session.user.role === 'STORE_OWNER')) return { success: false, error: 'Erro usuário não autorizado' }

        const strs = await prisma.store.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                subscriptions: { include: { plan: true } }
            }
        })

        return { success: true, data: strs }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar dados' }
    }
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

/**
 * Adiciona slug em todas as lojas💳✅. 
 * @author Mateus Cassuque
 * 
 * @returns
 */
export async function fixSlug() {
    const stores = await prisma.store.findMany({
        where: { slug: null },
    })

    const slugs: string[] = []

    for (const store of stores) {
        const slug = await generateSlug(store.name)

        await prisma.store.update({
            where: { id: store.id },
            data: {
                slug
            }
        })

        slugs.push(slug)
    }

    return slugs
}

