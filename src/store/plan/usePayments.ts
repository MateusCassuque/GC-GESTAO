import { create } from 'zustand'
import { OrderWithRelations, OrderFormData, ICustomer, IDeliveryMan, IProduto, ISubscriptionCreate, ISubscription, IPayment, } from '@/types'
import { Payment, Product } from '@prisma/client'
import axios from 'axios'
import { toast } from 'sonner'
import { useStore } from '../useStore'


// Interface para o estado do modal
interface OrderModalState {
    // Dados
    payments: IPayment[]

    // UI States
    isLoading: boolean
    isSaving: boolean
}

// Interface das ações
interface OrderModalActions {


    // CRUD operations
    fetchPayments: () => Promise<void | string>

    // Gerenciamento de estado
}

// Estado inicial
const initialState: OrderModalState = {
    payments: [],
    isLoading: false,
    isSaving: false,
}

export const usePayments = create<OrderModalState & OrderModalActions>((set, get) => ({
    ...initialState,

    fetchPayments: async () => {
        try {
            set({ isLoading: true })
            const res = await axios.get(`/api/payments`)

            if (!res.data.error) {
                set({ payments: res.data.data })
                return
            }

            toast.success(res.data.error)
            return

        } finally {
            set({ isLoading: false })
        }
    },
}))