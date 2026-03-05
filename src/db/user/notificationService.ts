'use server'

// import { publishToUser, getPresenceCount } from '@/lib/ably'
// import { sendOneSignalToPlayerIds } from '@/lib/onesignal'
import { INotification, INotificationsCreate } from '@/types/notification'
import { IUserAuth } from '@/types'
import { prisma } from '@/lib/prisma'

export async function createNotification({ title, message, link, userId, storeId }: INotificationsCreate) {
  try {// 1) salvar no banco
    const notification = await prisma.notification.create({
      data: { userId, title, message, link, storeId },
    })

    // 2) publish realtime via Ably
    // try {
    //   await publishToUser(userid, 'new-notification', notification)
    // } catch (err) {
    //   console.error('Ably publish error', err)
    // }

    // 3) verificar presença — se ninguém online, enviar OneSignal
    // try {
    //   const presenceCount = await getPresenceCount(userid)
    //   if (presenceCount === 0) {
    //     // buscar playerIds do user
    //     const subs = await prisma.oneSignalSubscription.findMany({ where: { userId: userid } })
    //     const playerIds = subs.map((s: any) => s.playerId)
    //     if (playerIds.length > 0) {
    //       await sendOneSignalToPlayerIds(playerIds, title, message, link, { notificationId: notification.id })
    //     }
    //   }
    // } catch (err) {
    //   console.error('Presence / OneSignal send error', err)
    // }
    return { success: true, data: notification }
  } catch (er) {
    return { success: false, data: 'Erro registrar Notificação' }
  }
}

export async function getNotifications(userId?: string | null, storeId?: string | null) {
  try {
    const notications = await prisma.notification.findMany({
      where: { storeId, userId },
      orderBy: { createdAt: 'desc' }
    })

    return { success: true, data: notications }
  } catch (error) {
    return { success: false, error: 'Erro ao buscar notificações' }
  }
}

export async function getAdminNotifications(user: IUserAuth)
// : Promise<INotification[]> 
{
  // try {
  //   if (user.role != 'ADMIN') {
  //     throw new Error('usuário não autorizado')

  //   }

  //   return await prisma.notification.findMany({
  //     where: { userid: null, storeId: null },
  //     orderBy: { createdAt: 'desc' }
  //   })
  // } catch (error) {
  //   throw new Error('Erro ao Buscar notifictions' + error)
  // }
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