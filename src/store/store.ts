import { useAPI } from '@/hooks/useApi'
import { toast } from 'sonner'
import { create } from 'zustand'

interface Store {
    id: string
    name: string
    description?: string
}

interface StoreState {
    stores: Store[]
    loading: boolean
    fetchStores: () => Promise<void>
    createStore: (data: { name: string; description?: string; ownerId: string }) => Promise<void>
}

export const useStore = create<StoreState>((set) => ({
    stores: [],
    loading: false,

    fetchStores: async () => {
        set({ loading: true })
        try {
            const res = await useAPI.get('/api/store')

            if (res.status) {
                toast.error(`${res.status == 404 ? 'Rota não encontrado' : res.status == 401 ? 'Não autorizado' : 'Erro de servidor'}`, { closeButton: true })
            }

            set({ stores: res.response })
        } finally {
            set({ loading: false })
        }
    },

    createStore: async (data) => {
        set({ loading: true })
        try {
            const res = await useAPI.post('/api/store', data)

            if (res.status) {
                toast.error(`Erro ao registar Loja`, { closeButton: true })
            }

            set((state) => ({ stores: [...state.stores, res.data] }))
        } finally {
            set({ loading: false })
        }
    }
}))