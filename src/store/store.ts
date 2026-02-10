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
    // createStore: (data: { name: string; description?: string; ownerId: string }) => Promise<void>
}

export const useStore = create<StoreState>((set) => ({
    stores: [],
    loading: false,

    fetchStores: async () => {
        set({ loading: true })
        try {
            const res = await fetch('/api/store')

            if(res.ok){
                const response=await res.json()
                set({ stores: response })
            }
        } finally {
            set({ loading: false })
        }
    },

    // createStore: async (data) => {
    //     set({ loading: true })
    //     try {
    //         const res = await fetch('/api/store', {
                
    //         })
    //         set((state) => ({ stores: [...state.stores, res.data] }))
    //     } finally {
    //         set({ loading: false })
    //     }
    // }
}))