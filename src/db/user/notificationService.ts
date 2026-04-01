'use server'

import { INotification, INotificationsCreate } from '@/types/notification'
import { prisma } from '@/lib/prisma'

export async function createNotification({ title, message, link, userId, storeId }: INotificationsCreate) {
  try {
    const notification = await prisma.notification.create({
      data: { userId, title, message, link, storeId },
    })

    return { success: true, data: notification }
  } catch (er) {
    return { success: false, data: 'Erro registrar Notificação' }
  }
}

export async function getNotifications(storeId: string) {
  try {
    const notications = await prisma.notification.findMany({
      where: { storeId },
      orderBy: { createdAt: 'desc' }
    })

    return { success: true, data: notications }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar notificações' }
  }
}

export async function getUSerNotifications(userId: string) {
  try {
    const notications = await prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    })

    return { success: true, data: notications }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar notificações' }
  }
}

export async function getAdminNotifications() {
  try {
    const notications = await prisma.notification.findMany({
      where: { storeId: null, userId: null },
      orderBy: { createdAt: 'desc' }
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