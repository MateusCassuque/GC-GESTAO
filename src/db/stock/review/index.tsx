'use server'

import { prisma } from '@/lib/prisma'
import { AvaliacaoBase } from '@/types'


/**
 * Criar reviews
 * @author Mateus Cassuque
 */
export async function createReview(dataRecevid: AvaliacaoBase) {
    try {
        const response = await prisma.review.create({
            data: dataRecevid
        })

        return { success: true, data: response }
    } catch (error) {
        return { success: false, error: (error as Error).message || 'Produto não registrado, algo correu mal.' }
    }
}