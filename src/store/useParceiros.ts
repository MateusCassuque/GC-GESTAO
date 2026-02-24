import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner';
import { IUser } from '@/types';
import { IUserData } from '@/db/user/internalUser';


interface UserState {
    users: IUser[]
    currentParceiro?: IUser
    loading: boolean
    refreshing: boolean
    saving: boolean

    fetchUsers: (storeId: string, refreshing?: boolean) => Promise<void>
    createUser: (storeId: string, data: IUserData) => Promise<void | string>
    updateUser: (id: string, data: Partial<IUser>) => Promise<void | string>
    deleteUser: (id: string) => Promise<void>
}

export const useUsers = create<UserState>((set) => ({
    users: [],
    loading: false,
    refreshing: false,
    saving: false,


    fetchUsers: async (storeId, refreshing) => {
        refreshing ? set({ refreshing: true }) : set({ loading: true })
        try {
            const res = await axios.get(`/api/store/${storeId}/users`)
            set({ users: res.data })
        } finally { refreshing ? set({ refreshing: false }) : set({ loading: false }) }
    },

    createUser: async (storeId, data) => {
        set({ saving: true })
        try {
            const res = await axios.post('/api/users', { storeId, ...data })
            if (res.data.success) {
                set(state => ({ users: [...state.users, res.data] }))
                set({ currentParceiro: res.data })
                toast.success('Parceiro adicionado com sucesso✅', { position: 'top-center' })
                console.log(res.data)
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
