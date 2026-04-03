import { create } from 'zustand'
import { OrderWithRelations, OrderFormData, ICustomer, IDeliveryMan, IProduto, ISubscriptionCreate, ISubscription, IPayment, IPaymentKpi, } from '@/types'
import { Payment, Product } from '@prisma/client'
import axios from 'axios'
import { toast } from 'sonner'
import { useStore } from '../useStore'
import { useUserStore } from '../userStore'


// Interface para o estado do modal
interface OrderModalState {
    // Dados
    payments: IPayment[]
    currentPayment?: IPayment
    KPI?: IPaymentKpi

    // UI States
    isLoading: boolean
    isSaving: boolean
}

// Interface das ações
interface OrderModalActions {
    // CRUD operations
    fetchPayments: () => Promise<void>
    fetchPaymentById: (id: string) => Promise<void>
    fetchPaymentByStore: (storeId: string) => Promise<void>

    paymentOrder: (id: string) => Promise<void>
    paymentAprove: (id: string, isList?: boolean) => Promise<void>
    paymentReject: (id: string, isList?: boolean) => Promise<void>


    // Análise de Dados - KPI
    getKpi: () => Promise<void>

    // Estado
    updateList: (isList?: boolean) => Promise<void>

}

// Estado inicial
const initialState: OrderModalState = {
    payments: [],
    isLoading: false,
    isSaving: false,
}

export const usePayments = create<OrderModalState & OrderModalActions>((set, get) => ({
    ...initialState,

    getKpi: async () => {
        try {
            set({ isLoading: true })
            const res = await axios.get(`/api/payments/kpi`)

            if (!res.data.error) {
                set({ KPI: res.data.data })
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isLoading: false })
        }
    },

    fetchPayments: async () => {
        try {
            set({ isLoading: true })
            const res = await axios.get(`/api/payments`)

            if (!res.data.error) {
                set({ payments: res.data.data })
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isLoading: false })
        }
    },

    fetchPaymentById: async (id) => {
        try {
            set({ isLoading: true })
            const res = await axios.get(`/api/payments/${id}`)

            if (!res.data.error) {
                set({ currentPayment: res.data.data })
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isLoading: false })
        }
    },

    fetchPaymentByStore: async (storeId) => {
        try {
            set({ isLoading: true })
            const res = await axios.get(`/api/payments/${storeId}/store`)

            if (!res.data.error) {
                set({ currentPayment: res.data.data })
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isLoading: false })
        }
    },

    paymentOrder: async (id) => {
        try {
            set({ isSaving: true })
            const res = await axios.post(`/api/payments/${id}`)

            if (!res.data.error) {
                toast.success('Solicitação de aprovação enviada com sucesso')
                set({ currentPayment: res.data.data })
                const { authenticateUser } = useUserStore()
                await authenticateUser()
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isSaving: false })
        }
    },

    paymentAprove: async (id, isList) => {
        try {
            set({ isSaving: true })
            const res = await axios.patch(`/api/payments/${id}`)

            if (!res.data.error) {
                set({ currentPayment: res.data.data })
                toast.success('Pagamento aprovado com sucesso')
                const { updateList } = get()
                await updateList(isList)
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isSaving: false })
        }
    },

    paymentReject: async (id, isList) => {
        try {
            set({ isSaving: true })
            const res = await axios.delete(`/api/payments/${id}`)

            if (!res.data.error) {
                set({ currentPayment: res.data.data })
                toast.success('Pagamento Rejeitado com sucesso')
                const { updateList } = get()
                await updateList(isList)
                return
            }

            toast.error(res.data.error)
            return

        } finally {
            set({ isSaving: false })
        }
    },

    updateList: async (isList) => {
        if (isList) {
            const { fetchPayments } = get()
            await fetchPayments()

        } else {
            const { authenticateUser } = useUserStore()
            await authenticateUser()
        }
    }
}))