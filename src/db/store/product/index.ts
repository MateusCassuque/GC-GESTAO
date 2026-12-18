'use server'

import { getTenant } from "@/lib/getHost"
import { prisma } from "@/lib/prisma"



/**
 * busca avancada / marktplace
 * @author Mateus Cassuque
 */
export interface propsSearch { query?: string, minPrice?: number, maxPrice?: number, category?: string, sort?: string }
export async function searchProducts({ query, minPrice, maxPrice, category, sort }: propsSearch) {
    try {
        const products = await prisma.product.findMany({
            where: {
                AND: [

                    query
                        ? {
                            name: {
                                contains: query,
                                mode: "insensitive"
                            }
                        }
                        : {},

                    category
                        ? {
                            category: {
                                name: {
                                    contains: category,
                                    mode: "insensitive"
                                }
                            }
                        }
                        : {},

                    minPrice
                        ? { price: { gte: minPrice } }
                        : {},

                    maxPrice
                        ? { price: { lte: maxPrice } }
                        : {}

                ],
                isActive: true,
                stock: { gt: 0 },
            },
            include: {
                store: true,
                productImages: { orderBy: { position: 'asc' } },
                category: { select: { id: true, name: true } },
                lots: { where: { quantity: { gt: 0 } }, orderBy: { expiryAt: 'asc' } },
                reviews: true
            },

            orderBy:
                sort === "price_asc"
                    ? { price: "asc" }
                    : sort === "price_desc"
                        ? { price: "desc" }
                        : { createdAt: "desc" }

        })

        const hostMode = await getTenant()
        return { success: true, data: hostMode === 'local' ? products : products.filter(pr => pr.productImages.length) }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}


/**
 * busca produto por id para o cliente
 * @author Mateus Cassuque
 */
export async function GetProductIdOG(id: string) {
    try {
        const product = await prisma.product.findUniqueOrThrow({
            where: { id },
            // include: {
            //     productImages: true,
            // },
            select: {
                productImages: true,
                name: true,
                price: true,
            }
        })

        return { success: true, data: product }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}

export async function GetProductId(id: string) {
    try {

        const product = await prisma.product.findUniqueOrThrow({
            where: { id },
            include: {
                lots: { where: { quantity: { gt: 0 } }, orderBy: { expiryAt: 'asc' } },
                store: true,
                reviews: { orderBy: { createdAt: 'desc' } },
                productImages: { orderBy: { position: 'asc' } },
                category: { select: { id: true, name: true } }
            }
        })

        // Get Relationad Products
        const relacionados = await prisma.product.findMany({
            where: {
                id: { not: id },
                category: { name: { contains: product?.category?.name, mode: 'insensitive' } },
                isActive: true,
                stock: { gt: 0 }
            },

            include: {
                productImages: { orderBy: { position: 'asc' } },
                category: { select: { id: true, name: true } },
                lots: { where: { quantity: { gt: 0 } }, orderBy: { expiryAt: 'asc' } },
                store: true
            },

            orderBy: {
                // price: 'asc',
                createdAt: 'desc'
            }
        })

        const hostMode = await getTenant()

        return { success: true, data: { product, relacionados: hostMode === 'local' ? relacionados : relacionados.filter(pr => pr.productImages.length) } }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}


/**
 * busca todas as categorias de produto para o cliente
 * @author Mateus Cassuque
 * @returns categorys: string []
 * @description Busca todas as categórias registradas do sistema para poder filtar na loja
 */
export async function GetProductCategorys() {
    try {
        const resC = await prisma.productCategory.findMany({
            select: { name: true }
        })

        const categorySet = new Set(
            resC.flatMap(e => e.name.toUpperCase() || [])
        )

        return { success: true, data: [...categorySet] }
    } catch (error) {
        return { success: false, error: 'Erro ao buscar produtos' }
    }
}