// store/useNotificationStore.ts
import { create } from 'zustand'
import { setAppBadge, clearAppBadge } from '@/lib/pwa-badge'
import { INotification } from '@/types/notification'
import { markAllRead, markRead } from '@/db'
import { toast } from 'sonner'
import { IUserAuth } from '@/types'
import axios from 'axios'
import { UserRole } from '@prisma/client'



type State = {
  list: INotification[]
  loading: boolean,
  unreadCount: number
  add: (n: INotification) => void
  markRead: (id: string) => void
  // setAdminList: (user:IUserAuth) => void
  setList: (userId: string, role: UserRole, storeId?: string) => void
  markAllRead: (notifications: INotification[]) => void
}

export const useNotificationStore = create<State>((set, get) => ({
  list: [],
  unreadCount: 0,
  loading: false,

  // setAdminList: async (user) => {
  //   const notifications = await getAdminNotifications(user)

  //   const unread = notifications.filter(i => !i.read).length

  //   set({ list: notifications, unreadCount: unread })
  //   unread > 0 ? setAppBadge(unread) : clearAppBadge()
  // },

  setList: async (userId, role, storeId) => {
    try {
      set({ loading: true })

      const params = new URLSearchParams({ userId })

      if (role) params.append('role', role)
      if (storeId) params.append('storeId', storeId)

      const notifications = await axios.get(`/api/notifications?${params}`)

      if (notifications.data.success) {
        const unread = notifications.data.data.filter((i: INotification) => !i.read).length

        set({ list: notifications.data.data, unreadCount: unread })
        unread > 0 ? setAppBadge(unread) : clearAppBadge()
      }
    } finally {
      set({ loading: false })
    }

  },

  add: (n) => {
    set((s) => {
      const updated = [n, ...s.list]
      const unread = updated.filter(i => !i.read).length
      unread > 0 ? setAppBadge(unread) : clearAppBadge()
      return { list: updated, unreadCount: unread }
    })
  },

  markAllRead: async (notifications) => {
    try {
      set({ loading: true })
      const response = await markAllRead(notifications)
      if (!(response instanceof Error)) {
        set((s) => {
          const updated = s.list.map(i => ({ ...i, read: true }))
          clearAppBadge()
          return { list: updated, unreadCount: 0 }
        })
      }
    } catch (error) {
      toast.error('Erro ao marcar todas como lidas.')
    } finally {
      set({ loading: false })
    }
  },

  markRead: async (id) => {
    try {
      const response = await markRead(id)
      if (!(response instanceof Error)) {
        set((s) => {
          const updated = s.list.map((i) => {
            if (i.id == id) { i.read = true }
            return i
          })
          const unread = updated.filter(i => !i.read).length
          unread > 0 ? setAppBadge(unread) : clearAppBadge()
          return { list: updated, unreadCount: unread }
        })
      }
    } catch (error) {
      toast.error('Erro ao marcar como lidas.')
    }
  }
}))