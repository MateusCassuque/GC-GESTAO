"use server"

import { prisma } from "@/lib/prisma"
import { IStockList } from "@/types/deliveryStock"

export async function getDeliveryManStock(deliveryManId: string) {
  try {
    // Buscando delivery stock
    const dlyRes = await prisma.deliveryStock.findMany({
      where: {
        deliveryManId,
        // quantityRemaining: {
        //   gte: 0
        // }, 
        // quantitySold: { gte: 0 }
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            price: true,
            // images: true
          }
        },
        deliveryMan: true,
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

    // Buscando Transações
    const res = await prisma.transaction.findMany({
      where: {
        order: {
          delivery: { deliveryManId },
        },
        status: 'PENDENTE',
        type: 'ENTRADA',
        category: 'VENDA'
      }, include: { order: { include: { items: true } } }
    })

    // Filtrando totais
    const stock = dlyRes.map((dly) => {
      const tx = res.map((e) => {
        const items = e.order?.items.filter((i) => i.productId === dly.productId)

        if (items?.length) {
          const total = items.reduce((acc, it) => acc + (it.price * it.quantity), 0)
          const totalQt = items.reduce((acc, it) => acc + it.quantity, 0)
          const transId = e.id
          return { total, totalQt, transId }
        }
      })

      const transList = dly.quantitySold > 0 ? tx.map(e => {
        if (e?.transId) return e.transId
      }) : []

      return {
        ...dly,
        totalPendente: dly.quantitySold > 0 ? tx.reduce((s, tx) => (s || 0) + (tx?.total || 0), 0) : 0,
        totalQtPendente: dly.quantitySold > 0 ? tx.reduce((s, tx) => (s || 0) + (tx?.totalQt || 0), 0) : 0,
        transactionIds: transList.filter(e => e),
      }
    })

    return { success: true, data: stock }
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


    for (const dly of dlyRes) {
      // const pro = await prisma.product.findUnique({ where: { id: dly.productId }, select: { name: true, id: true, price: true } })
      const del = await prisma.deliveryMan.findUnique({ where: { id: dly.deliveryManId }, select: { name: true, id: true, userId: true } })

      const res = dly._sum.quantitySold ? await prisma.transaction.findMany({
        where: {
          order: {
            delivery: { deliveryManId: dly.deliveryManId },
          },
          status: 'PENDENTE',
          type: 'ENTRADA',
          category: 'VENDA'
        }, include: { order: true }
      }) : []

      const totalPendente = res.reduce((acc, t) => acc + (t.amount - (t.order?.deliveryFee || 0)), 0)

      dlyStock.push({
        ...dly,
        deliveryMan: del,
        totalPendente
      })
    }

    const totalPendente = dlyStock.reduce((s, p) => s + p.totalPendente, 0)

    return { success: true, data: { dlyStock, totalPendente } }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar dados' }
  }
}

