import { create } from 'zustand'
import axios from 'axios'

interface User { id: string; name: string; email: string; role: string }

interface UserState {
    users: User[]
    loading: boolean
    fetchUsers: (storeId: string) => Promise<void>
    createUser: (data: { name: string; email: string; password: string; role: string; storeId: string }) => Promise<void>
    updateUser: (id: string, data: Partial<User>) => Promise<void>
    deleteUser: (id: string) => Promise<void>
}

export const useUsers = create<UserState>((set) => ({
    users: [],
    loading: false,

    fetchUsers: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/users', { params: { storeId } })
            set({ users: res.data })
        } finally { set({ loading: false }) }
    },

    createUser: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/users', data)
            set(state => ({ users: [...state.users, res.data] }))
        } finally { set({ loading: false }) }
    },

    updateUser: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/users/${id}`, data)
            set(state => ({ users: state.users.map(u => u.id === id ? res.data : u) }))
        } finally { set({ loading: false }) }
    },

    deleteUser: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/users/${id}`)
            set(state => ({ users: state.users.filter(u => u.id !== id) }))
        } finally { set({ loading: false }) }
    }
}))
