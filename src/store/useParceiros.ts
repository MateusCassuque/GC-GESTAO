import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner';
import { IUser } from '@/types';
import { IUserData } from '@/db/user/internalUser';
import { UserRole, UserStatus } from '@prisma/client';

interface IFilters {
    status?: UserStatus
    type?: UserRole
}
interface UserState {
    users: IUser[]
    currentParceiro?: IUser
    loading: boolean
    refreshing: boolean
    saving: boolean
    filters: IFilters,

    fetchUsers: (storeId: string, refreshing?: boolean) => Promise<void>

    // Sets
    setFilters: (filters: IFilters) => void

    createUser: (storeId: string, data: IUserData) => Promise<void | string>
    updateUser: (id: string, data: Partial<IUser>) => Promise<void | string>
    deleteUser: (id: string) => Promise<void>
}

export const useUsers = create<UserState>((set, get) => ({
    users: [],
    loading: false,
    refreshing: false,
    saving: false,
    filters: {},

    setFilters(filters) {
        set((st) => ({ filters: { ...st.filters, ...filters } }))
    },

    fetchUsers: async (storeId, refreshing) => {
        const { filters } = get()
        refreshing ? set({ refreshing: true }) : set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })

            if (filters.status) params.append('status', filters.status)
            if (filters.type) params.append('type', filters.type)

            const res = await axios.get(`/api/users?${params}`)
            if (res.data.success) {
                set({ users: res.data.data })

            }
        } finally { refreshing ? set({ refreshing: false }) : set({ loading: false }) }
    },

    createUser: async (storeId, data) => {
        set({ saving: true })
        try {
            const res = await axios.post('/api/users', { storeId, ...data })
            if (res.data.success) {
                set(state => ({ users: [...state.users, res.data.data] }))
                toast.success('Parceiro adicionado com sucesso✅', { position: 'top-center' })
                console.log(res.data)
                const { fetchUsers } = get()
                await fetchUsers(storeId, true)
                return res.data.data.id
            }

            toast.error(res.data.error, { position: 'top-center' })
            return
        } catch (er) {
            toast.error('Erro ao registrar Parceiro, Email já existe ou tenta mais tarde', { position: 'top-center' })
        } finally { set({ saving: false }) }
    },

    updateUser: async (id, data) => {
        set({ saving: true })
        try {
            const res = await axios.put(`/api/users/${id}`, data)
            if (res.data.success) {
                set(state => ({ users: state.users.map(u => u.id === id ? res.data.data : u) }))
                toast.success('Alterações registradas com sucesso✅')
                return res.data.data.id
            }

            toast.error('Alteração não registradas, algo correu mal.')
        } finally { set({ saving: false }) }
    },

    deleteUser: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/users/${id}`)
            set(state => ({ users: state.users.filter(u => u.id !== id) }))
        } finally { set({ loading: false }) }
    }
}))
