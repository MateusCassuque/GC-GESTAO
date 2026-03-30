'use server'

import { prisma } from "@/lib/prisma"

export async function getUsersAdmi() {
    try {
        const users = await prisma.user.findMany()

        return { success: true, data: users }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Erro ao buscar users' }
    }
}