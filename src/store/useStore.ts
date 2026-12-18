import { create } from 'zustand'
import axios from 'axios'
import { IStoreCreate, IStoreShow } from '@/types'
import { toast } from 'sonner'
import { useUserStore } from './userStore'
import { Plan } from '@prisma/client'

interface StoreState {
    stores: IStoreShow[]
    plans: Plan[]
    currentStore?: IStoreShow
    currentStoreSlug?: IStoreShow
    storeError?: string

    currentStoreData?: Partial<IStoreCreate>
    saving: boolean
    loading: boolean
    plansLoading: boolean
    tenant?: "app" | "local" | "store"
    fetchStore: (slug: string) => Promise<void>
    fetchStores: () => Promise<void>
    getPlans: () => Promise<void>
    setUserStore: (store: IStoreShow) => Promise<void>

    setTenant: () => Promise<void>
    setCurrentStore: (storeData: Partial<IStoreCreate>) => void
    createStore: (data: IStoreCreate, ownerId: string) => Promise<void | string>
    updateStore: (id: string, data: Partial<IStoreCreate>) => Promise<void | string>

    activeStore: (id: string) => Promise<void>
    desativeStore: (id: string) => Promise<void>
    deleteStore: (id: string) => Promise<void>
}

export const useStore = create<StoreState>((set, get) => ({
    stores: [],
    saving: false,
    loading: false,
    plansLoading: true,
    plans: [],
    setCurrentStore: (storeData) => {
        set(state => ({ currentStoreData: { ...state.currentStoreData, ...storeData } }))
    },

    setTenant: async () => {
        const res = await axios.get('/api/tenant')
        if (res.data) set({ tenant: res.data })
        return
    },

    fetchStores: async () => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/store')
            set({ stores: res.data.data })
        } finally { set({ loading: false }) }
    },

    fetchStore: async (slug) => {
        set({ loading: true, storeError: undefined })
        try {
            const res = await axios.get(`/api/store/${slug}`)
            const store = res.data
            if (store && store.id) {
                set({ currentStoreSlug: store, storeError: undefined })
            } else {
                set({
                    currentStoreSlug: undefined,
                    storeError: store?.error || 'Loja não encontrada',
                })
            }
        } catch {
            set({ currentStoreSlug: undefined, storeError: 'Loja não encontrada' })
        } finally { set({ loading: false }) }
    },

    setUserStore: async (store) => {
        set({ loading: true })
        try {
            set({ currentStore: store })
        } finally { set({ loading: false }) }
    },

    createStore: async (data, ownerId) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/store', { ...data, ownerId })
            if (res.data.success) {
                set(state => ({ stores: [...state.stores, res.data.data] }))
                set({ currentStore: res.data.data })

                toast.success('🏪Loja registrado com sucesso!', { position: 'top-center' })

                return res.data.data.id as string
            }
            toast.error(res.data.error, { position: 'top-center' })
            return
        } finally { set({ loading: false }) }
    },

    updateStore: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/store/${id}`, data)
            if (res.data.success) {
                set(state => ({ stores: state.stores.map(s => s.id === id ? res.data.data : s) }))
                set({ currentStore: res.data.data })
                toast.success('Alterações registradas com sucesso✅')
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser()
                return 'ok'
            } else toast.error('Erro ao salvar configurações da loja')

        } finally { set({ loading: false }) }
    },

    deleteStore: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/store/${id}`)
            set(state => ({ stores: state.stores.filter(s => s.id !== id) }))
        } finally { set({ loading: false }) }
    },

    activeStore: async (id) => {
        set({ saving: true })
        try {
            const res = await axios.post(`/api/admin/store/${id}`, {
                status: 'Active'
            })

            if (res.data.success) {
                const { fetchStores } = get()
                await fetchStores()
            }

        } finally { set({ saving: false }) }
    },

    desativeStore: async (id) => {
        set({ saving: true })
        try {
            const res = await axios.post(`/api/admin/store/${id}`, {
                status: 'desactive'
            })

            if (res.data.success) {
                const { fetchStores } = get()
                await fetchStores()
            }
        } finally { set({ saving: false }) }
    },

    getPlans: async () => {
        set({ plansLoading: true })
        try {
            const res = await axios.get(`/api/plans`)
            if (res.data?.success && Array.isArray(res.data.data)) {
                set({ plans: res.data.data })
            }
        } catch (error) {
            console.error(error)
        } finally { set({ plansLoading: false }) }
    }
}))