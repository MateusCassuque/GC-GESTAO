'use server'

import { publishToUser, getPresenceCount } from '@/lib/ably'
import { sendOneSignalToPlayerIds } from '@/lib/onesignal'
import { INotification } from '@/types/notification'
import { IUserAuth } from '@/types'
import { prisma } from '@/lib/prisma'

export async function createNotification(userid: string, { title, message, link, categoryid, projetoid, propostaid, }: { title: string, message: string, link?: string, categoryid?: string, projetoid?: string, propostaid?: string, }) {
  // 1) salvar no banco
  const userId = userid == '' ? null : userid
  const notification = await prisma.notification.create({
    data: { userid: userId, title, message, link, categoryid, projetoid, propostaid },
  })

  // 2) publish realtime via Ably
  try {
    await publishToUser(userid, 'new-notification', notification)
  } catch (err) {
    console.error('Ably publish error', err)
  }

  // 3) verificar presença — se ninguém online, enviar OneSignal
  try {
    const presenceCount = await getPresenceCount(userid)
    if (presenceCount === 0) {
      // buscar playerIds do user
      const subs = await prisma.oneSignalSubscription.findMany({ where: { userId: userid } })
      const playerIds = subs.map((s: any) => s.playerId)
      if (playerIds.length > 0) {
        await sendOneSignalToPlayerIds(playerIds, title, message, link, { notificationId: notification.id })
      }
    }
  } catch (err) {
    console.error('Presence / OneSignal send error', err)
  }

  return notification
}

export async function getUserNotifications(userId: string, isFreela = false, categoryid?: string): Promise<INotification[]> {
  try {
    if (isFreela) {
      const userNotificationsCategory = await prisma.notification.findMany({
        where: { categoryid },
        orderBy: { createdAt: 'desc' }
      })

      const userNotificationsId = await prisma.notification.findMany({
        where: { userid: userId },
        orderBy: { createdAt: 'desc' }
      })

      const userNotifications = userNotificationsId.concat(userNotificationsCategory)
      return userNotifications
    }

    return await prisma.notification.findMany({
      where: { userid: userId },
      orderBy: { createdAt: 'desc' }
    })
  } catch (error) {
    throw new Error('Erro ao Buscar notifictions' + error)
  }
}

export async function getAdminNotifications(user: IUserAuth): Promise<INotification[]> {
  try {
    if (user.role != 'ADMIN') {
      throw new Error('usuário não autorizado')

    }

    return await prisma.notification.findMany({
      where: { userid: null, jobid: null, projetoid: null, propostaid: null, categoryid: null },
      orderBy: { createdAt: 'desc' }
    })
  } catch (error) {
    throw new Error('Erro ao Buscar notifictions' + error)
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