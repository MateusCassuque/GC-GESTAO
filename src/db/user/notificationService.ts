'use server'

import { INotification, INotificationsCreate } from '@/types/notification'
import { prisma } from '@/lib/prisma'

export async function createNotification({ title, message, link, userId, customerId, storeId }: INotificationsCreate) {
  try {
    const notification = await prisma.notification.create({
      data: { userId, title, message, link, storeId, customerId },
    })

    return { success: true, data: notification }
  } catch (er) {
    return { success: false, data: 'Erro registrar Notificação' }
  }
}

export async function getUSerNotifications(userId: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId }, include: {
        customer: true,
      }
    }) 
    if (!user) throw new Error('Usuário não encontrado')

    const notications = user.role === 'CUSTOMER' ? await prisma.notification.findMany({
      where: { customerId: user.customer?.id || '' },
      orderBy: { createdAt: 'desc' }
    })
      : user.role === 'DELIVERY' ? await prisma.notification.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' }
      })
        : user.role === 'STORE_OWNER' || user.role === 'STORE_SALES' ? await prisma.notification.findMany({
          where: {
            storeId: user.storeId,
            AND: [
              { userId: null },
              { isAdmin: false },
              { customerId: null },
            ]
          },
          orderBy: { createdAt: 'desc' }
        })
          : user.role === 'ADMIN' ? await prisma.notification.findMany({
            where: { isAdmin: true },
            orderBy: { createdAt: 'desc' }
          })
            : []

    return { success: true, data: notications }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar notificações' }
  }
}

export async function fixNotifications() {
  try {
    const notications = await prisma.notification.updateMany({
      where: {
        AND: [
          { userId: null },
          { storeId: null },
          { customerId: null },
        ]
      },
      data: {
        isAdmin: true
      }
    })

    return { success: true, data: notications }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar notificações' }
  }
}


export async function markAllRead(notifications: INotification[]): Promise<void | Error> {
  try {
    for (const notification of notifications) {
      await prisma.notification.update({
        where: { id: notification.id },
        data: { read: true }
      })
    }
    return
  } catch (error) {
    throw new Error('Erro ao marcar todas como lidas')
  }
}

export async function markRead(id: string): Promise<void | Error> {
  try {
    await prisma.notification.update({
      where: { id },
      data: { read: true }
    })
    return
  } catch (error) {
    throw new Error('Erro ao marcar todas como lidas')
  }
}