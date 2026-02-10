// /lib/stores/useOnlineStore.ts
import { create } from 'zustand'

export interface OnlineUser {
  id: string
  name: string
  avatar?: string
  email: string
}

interface State {
  onlineUsers: OnlineUser[]
  setUsers: (users: OnlineUser[]) => void
  addUser: (user: OnlineUser) => void
  removeUser: (id: string) => void
  clearUsers: () => void
}

export const useOnlineStore = create<State>((set) => ({
  onlineUsers: [],

  setUsers: (users) => set({ onlineUsers: users }),

  addUser: (user) => set((s) => ({ onlineUsers: [...s.onlineUsers, user] })),

  removeUser: (id) =>
    set((s) => ({ onlineUsers: s.onlineUsers.filter((u) => u.id !== id) })),
  
  clearUsers: () => set({ onlineUsers: [] }),
}))
