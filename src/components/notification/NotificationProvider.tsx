'use client'
import { useEffect } from 'react'
import Ably from 'ably'
import { useNotificationStore } from '@/store/notificationStore'
import { useUserStore } from '@/store'
// NOTE: adjust import names according to your files

export default function NotificationProvider({ userId }: { userId: string }) {
  const { add } = useNotificationStore()

  useEffect(() => {
    if (!userId || !process.env.NEXT_PUBLIC_ABLY_KEY) return

    const ably = new Ably.Realtime({ key: process.env.NEXT_PUBLIC_ABLY_KEY, echoMessages: false })
    const channel = ably.channels.get(`notifications:${userId}`)

    channel.subscribe('new-notification', (msg: any) => {
      const payload = msg.data
      add({
        id: payload.id ?? String(Date.now()),
        title: payload.title ?? 'Notificação',
        message: payload.message ?? payload.body ?? '',
        link: payload.link,
        read: payload.read ?? false,
        createdAt: payload.createdAt ?? new Date().toISOString()
      })
    })

    // enter presence so server knows user is online
    channel.presence.enter({ clientId: `user:${userId}` })

    return () => {
      try {
        channel.presence.leave()
        channel.unsubscribe()
        ably.close()
      } catch (e) { }
    }
  }, [userId, add])

  return null
}