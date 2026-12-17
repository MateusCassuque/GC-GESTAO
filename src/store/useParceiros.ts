import { create } from 'zustand'
import axios from 'axios'
import { toast } from 'sonner'
import { IUser } from '@/types'
import { IUserData } from '@/db/user/internalUser'
import { UserRole, UserStatus } from '@prisma/client'
import { useStore } from './useStore'
import { useUserStore } from './userStore'

interface IFilters {
    status?: UserStatus
    type?: UserRole
}

interface UserState {
    users: IUser[]
    /** Utilizador carregado na página de detalhe (/parceiros/[id]). */
    currentParceiro?: IUser
    /** Utilizador alvo do modal de criar/editar/senha/ver. */
    modalUser?: IUser

    loading: boolean
    refreshing: boolean
    saving: boolean

    filters: IFilters,
    openModal: boolean,
    mode: 'Edit' | 'create' | 'view' | 'password'

    fetchUsers: (storeId: string, refreshing?: boolean) => Promise<void>
    fetchUsersAdmin: (refreshing?: boolean) => Promise<void>
    fetchUserById: (userId: string, silent?: boolean) => Promise<void>

    // Sets
    setFilters: (filters: IFilters) => void
    OpenModal: (mode: 'Edit' | 'create' | 'view' | 'password', user?: IUser) => void
    CloseModal: () => void

    createUser: (storeId: string, data: IUserData) => Promise<void | string>
    updateUser: (id: string, data: Partial<IUser>) => Promise<void | string>
    deleteUser: (id: string) => Promise<void>
    ActiveUser: (id: string) => Promise<void>
}

export const useUsers = create<UserState>((set, get) => ({
    users: [],
    loading: false,
    refreshing: false,
    saving: false,
    openModal: false,
    mode: 'create',
    filters: {},

    setFilters(filters) {
        set((st) => ({ filters: { ...st.filters, ...filters } }))
    },

    OpenModal(mode, user) {
        set({ openModal: true, mode, modalUser: user })
    },

    CloseModal() {
        set({ openModal: false, modalUser: undefined })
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

    fetchUsersAdmin: async (refreshing) => {
        const { filters } = get()
        refreshing ? set({ refreshing: true }) : set({ loading: true })
        try {
            const params = new URLSearchParams()

            if (filters.status) params.append('status', filters.status)
            if (filters.type) params.append('type', filters.type)

            const res = await axios.get(`/api/admin/users`)
            if (res.data.success) {
                set({ users: res.data.data })

            }
        } finally { refreshing ? set({ refreshing: false }) : set({ loading: false }) }
    },

    fetchUserById: async (userId, silent) => {
        if (!silent) set({ loading: true })
        try {
            const res = await axios.get(`/api/users/${userId}`)
            if (res.data?.success && res.data.data) {
                set({ currentParceiro: res.data.data })
            } else if (!silent) {
                set({ currentParceiro: undefined })
            }
        } catch {
            if (!silent) set({ currentParceiro: undefined })
        } finally {
            if (!silent) set({ loading: false })
        }
    },


    createUser: async (storeId, data) => {
        set({ saving: true })
        try {
            const res = await axios.post('/api/users', { storeId, ...data })
            if (res.data.success) {
                set(state => ({ users: [...state.users, res.data.data] }))
                toast.success('Parceiro adicionado com sucesso✅', { position: 'top-center' })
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
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser()
                if (get().currentParceiro?.id === id) {
                    await get().fetchUserById(id, true)
                }
                return res.data.data.id
            }

            const errorMessage = typeof res.data.error === 'string'
                ? res.data.error
                : res.data.error?.message
            toast.error(errorMessage || 'Alteração não registrada, algo correu mal.')
        } catch (er) {
            const error = er as { response?: { data?: { error?: string | { message?: string } } } }
            const raw = error.response?.data?.error
            const message = typeof raw === 'string' ? raw : raw?.message
            toast.error(message || 'Erro ao actualizar membro, tente novamente.')
        } finally { set({ saving: false }) }
    },

    deleteUser: async (id) => {
        set({ saving: true })
        try {
            const res = await axios.delete(`/api/users/${id}`)
            if (res.data.success) {
                const { fetchUsers, } = get()
                const store = useStore.getState().currentStore
                await fetchUsers(store?.id || '', true)
                if (get().currentParceiro?.id === id) {
                    await get().fetchUserById(id, true)
                }
            } else toast.error('Erro ao bloquear, tenta novamente mais tarde')
        } catch {
            toast.error('Erro ao bloquear, tenta novamente mais tarde')
        } finally { set({ saving: false }) }
    },

    ActiveUser: async (id) => {
        set({ saving: true })
        try {
            const res = await axios.patch(`/api/users/${id}`)
            if (res.data.success) {
                const { fetchUsers, fetchUsersAdmin } = get()

                const { currentUser } = useUserStore.getState()

                if (currentUser?.role === 'ADMIN') {
                    await fetchUsersAdmin()
                } else {
                    const store = useStore.getState().currentStore
                    await fetchUsers(store?.id || '', true)
                }

                if (get().currentParceiro?.id === id) {
                    await get().fetchUserById(id, true)
                }
            } else toast.error('Erro ao activar, tenta novamente mais tarde')
        } catch {
            toast.error('Erro ao activar, tenta novamente mais tarde')
        } finally { set({ saving: false }) }
    }
}))
