"use server"

import { prisma } from "@/lib/prisma"

export async function getDeliveryManStock(deliveryManId: string) {
  try {
    const stocks = await prisma.deliveryStock.findMany({
      where: {
        deliveryManId,
        quantityRemaining: {
          gt: 0
        }
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            images: true
          }
        },
        lot: {
          select: {
            id: true,
            unitCost: true,
            createdAt: true
          }
        }
      },
      orderBy: {
        createdAt: "asc"
      }
    })

    return { success: true, data: stocks }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar dados' }
  }
}

export async function getDeliveryStock(storeId: string) {
  try {
    const stocks = await prisma.deliveryStock.findMany({
      where: {
        product: { storeId },
        quantityRemaining: {
          gt: 0
        }
      },
      include: {
        deliveryMan: true,
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            images: true
          }
        },
        lot: {
          select: {
            id: true,
            unitCost: true,
            createdAt: true
          }
        }
      },
      orderBy: {
        createdAt: "asc"
      }
    })
    return { success: true, data: stocks }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar dados' }
  }
}

