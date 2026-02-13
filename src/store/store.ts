import { create } from 'zustand'
import axios from 'axios'

interface Store { id: string; name: string; description?: string }

interface StoreState {
    stores: Store[]
    loading: boolean
    fetchStores: () => Promise<void>
    createStore: (data: { name: string; description?: string; ownerId: string }) => Promise<void>
    updateStore: (id: string, data: Partial<{ name: string; description: string }>) => Promise<void>
    deleteStore: (id: string) => Promise<void>
}

export const useStore = create<StoreState>((set) => ({
    stores: [],
    loading: false,

    fetchStores: async () => {
        set({ loading: true })
        try {
            const res = await axios.get('/api/store')
            set({ stores: res.data })
        } finally { set({ loading: false }) }
    },

    createStore: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/store', data)
            set(state => ({ stores: [...state.stores, res.data] }))
        } finally { set({ loading: false }) }
    },

    updateStore: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/store/${id}`, data)
            set(state => ({ stores: state.stores.map(s => s.id === id ? res.data : s) }))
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