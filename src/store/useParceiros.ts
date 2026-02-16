import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner';
import { IUser } from '@/types';


interface UserState {
    users: IUser[]
    currentParceiro?: IUser
    loading: boolean
    fetchUsers: (storeId: string) => Promise<void>
    createUser: (data: { name: string; email: string; password: string; role: string; storeId: string }) => Promise<void | string>
    updateUser: (id: string, data: Partial<IUser>) => Promise<void>
    deleteUser: (id: string) => Promise<void>
}

export const useUsers = create<UserState>((set) => ({
    users: [],
    loading: false,

    fetchUsers: async (storeId) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/store/${storeId}/users`)
            set({ users: res.data })
        } finally { set({ loading: false }) }
    },

    createUser: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/users', data)
            if (res.data.id) {
                set(state => ({ users: [...state.users, res.data] }))
                set({ currentParceiro: res.data })
                toast.success('Parceiro adicionado com sucesso✅', { position: 'top-center' })
                return res.data.id
            }
            toast.error('Erro ao registrar Parceiro', { position: 'top-center' })
            return
        } catch (er) {
            toast.error('Erro ao registrar Parceiro, Email já existe ou tenta mais tarde', { position: 'top-center' })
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
