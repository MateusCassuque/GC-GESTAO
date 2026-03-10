"use server"

import { prisma } from "@/lib/prisma"
import { IStockList } from "@/types/deliveryStock"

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
    const dlyRes = await prisma.deliveryStock.groupBy({
      by: ['deliveryManId'],
      orderBy: { deliveryManId: 'asc' },
      where: {
        product: { storeId },
        quantityRemaining: { gt: 0 }
      },
      _sum: { quantityRemaining: true, quantityAssigned: true, quantitySold: true, quantityReturned: true }
    })

    const dlyStock: IStockList[] = []


    for (let index = 0; index < dlyRes.length; index++) {
      // const pro = await prisma.product.findUnique({ where: { id: dlyRes[index].productId }, select: { name: true, id: true, price: true } })
      const del = await prisma.deliveryMan.findUnique({ where: { id: dlyRes[index].deliveryManId }, select: { name: true, id: true, userId: true } })
      const res = await prisma.transaction.findMany({
        where: {
          order: {
            delivery: { deliveryManId: dlyRes[index].deliveryManId },
          },
          status: 'PENDENTE',
          type: 'ENTRADA',
          category: 'VENDA'
        }, select: { amount: true }
      })

      const totalPendente = res.reduce((acc, t) => acc + t.amount, 0)

      dlyStock.push({
        ...dlyRes[index],
        deliveryMan: del,
        totalPendente
      })

    }

    // console.log(dlyStock)
    return { success: true, data: dlyStock }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar dados' }
  }
}

