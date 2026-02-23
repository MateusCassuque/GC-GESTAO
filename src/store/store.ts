import { create } from 'zustand'
import axios from 'axios'
import { IStore, IStoreCreate, IStoreShow } from '@/types';
import { toast } from 'sonner';

interface Store { id: string; name: string; description?: string }

interface StoreState {
    stores: IStore[]
    currentStore?: IStoreShow
    currentStoreData?: Partial<IStoreCreate>
    loading: boolean

    fetchStores: () => Promise<void>
    setUserStore: (store: IStoreShow) => Promise<void>

    setCurrentStore: (storeData: Partial<IStoreCreate>) => Promise<void>
    createStore: (data: IStoreCreate, ownerId: string) => Promise<void | string>
    updateStore: (id: string, data: Partial<{ name: string; description: string }>) => Promise<void>

    deleteStore: (id: string) => Promise<void>
}

export const useStore = create<StoreState>((set) => ({
    stores: [],
    loading: false,

    setCurrentStore: async (storeData) => {
        set(state => ({ currentStoreData: { ...state.currentStoreData, ...storeData } }))
    },

    fetchStores: async () => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/store')
            set({ stores: res.data })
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
            if (res.data.id) {
                set(state => ({ stores: [...state.stores, res.data] }))
                set({ currentStore: res.data })

                toast.success('🏪Loja registrado com sucesso!', { position: 'top-center' })

                return res.data.id as string
            }
            toast.error('Erro ao registrar 🏪Loja', { position: 'top-center' })
            return
        } finally { set({ loading: false }) }
    },

    updateStore: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/store/${id}`, data)
            set(state => ({ stores: state.stores.map(s => s.id === id ? res.data : s) }))
            set({ currentStore: res.data })
        } finally { set({ loading: false }) }
    },

    deleteStore: async (id) => {
        set({ loading: true })
        try {
            await axios.delete(`/api/store/${id}`)
            set(state => ({ stores: state.stores.filter(s => s.id !== id) }))
        } finally { set({ loading: false }) }
    }
}))