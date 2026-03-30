'use server'

import { prisma } from "@/lib/prisma"

export async function ActiveStore(id: string) {
    try {
        const store = await prisma.store.update({
            where: { id },
            data: {
                isActive: true
            }
        })

        return { success: true, data: store }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar loja' }
    }
}

export async function DeativeStore(id: string) {
    try {
        const store = await prisma.store.update({
            where: { id },
            data: {
                isActive: false
            }
        })

        return { success: true, data: store }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar loja' }
    }
}

export async function DeleteStore(id: string) {
    try {
        const store = await prisma.store.update({
            where: { id },
            data: {
                isActive: false
            }
        })

        return { success: true, data: store }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar loja' }
    }
}