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
    // const dlyRes = await prisma.deliveryStock.groupBy({
    //   by: ['productId', 'deliveryManId', 'lotId', 'unitCost', 'salePrice', 'id'],
    //   orderBy: { deliveryManId: 'asc' },
    //   where: {
    //     product: { storeId }
    //   },
    //   _count: { quantityRemaining: true, quantityAssigned: true },
    //   _sum: { quantityRemaining: true, quantityAssigned: true, quantitySold: true, quantityReturned: true }
    // })

    // const dlyStock: {
    //   _count: { quantityRemaining: number | null, quantityAssigned: number | null },
    //   _sum: { quantityRemaining: number | null, quantityAssigned: number | null, quantitySold: number | null, quantityReturned: number | null }
    //   product: {
    //     id: string,
    //     name: string,
    //     price: number
    //   } | null,
    //   deliveryMan: {
    //     id: string,
    //     name: string,
    //   } | null,

    //   id: string,

    //   deliveryManId: string,
    //   lotId?: string | null,
    //   unitCost: number,
    //   salePrice: number,
    //   productId: string,
    // }[] = []


    // for (let index = 0; index < dlyRes.length; index++) {
    //   const pro = await prisma.product.findUnique({ where: { id: dlyRes[index].productId }, select: { name: true, id: true, price: true } })
    //   const del = await prisma.deliveryMan.findUnique({ where: { id: dlyRes[index].deliveryManId }, select: { name: true, id: true } })

    //   dlyStock.push({
    //     ...dlyRes[index],
    //     product: pro,
    //     deliveryMan: del,
    //     salePrice: dlyRes[index].salePrice || 0
    //   })

    // }

    const stocks = await prisma.deliveryStock.findMany({
      where: {
        product: { storeId },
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
        deliveryMan: {
          select: {
            id: true,
            name: true,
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

