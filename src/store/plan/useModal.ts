import { create } from 'zustand'
import { OrderWithRelations, OrderFormData, ICustomer, IDeliveryMan, IProduto, ISubscriptionCreate, ISubscription, } from '@/types'
import { Product } from '@prisma/client'
import axios from 'axios'
import { toast } from 'sonner'
import { useStore } from '../useStore'


// Interface para o estado do modal
interface OrderModalState {
    // Controle do modal
    isOpen: boolean
    mode: 'create' | 'edit' | 'view'


    // Dados
    createPlanData?: Partial<ISubscriptionCreate>
    editingPlan: ISubscription | null

    // UI States
    step: number
    direction: number,
    isLoading: boolean
    isSaving: boolean
    error: string | null

}

// Interface das ações
interface OrderModalActions {
    // Controle do modal
    openCreateModal: () => void
    openEditModal: (plan: ISubscription) => void
    openViewModal: (order: ISubscription) => void
    closeModal: () => void

    // CRUD operations
    createPlan: (data: ISubscriptionCreate, slug: string) => Promise<void | string>

    // Gerenciamento de estado
    setPlanData: (data: Partial<ISubscriptionCreate>) => void
    setDirection: (direction: number) => void
    setStep: (step: number) => void
    clearError: () => void
    resetState: () => void
}

// Estado inicial
const initialState: OrderModalState = {
    isOpen: false,
    step: 1,
    direction: 1,
    mode: 'create',
    editingPlan: null,
    isLoading: false,
    isSaving: false,
    error: null,
}

export const usePlanModal = create<OrderModalState & OrderModalActions>((set, get) => ({
    ...initialState,

    // Controle do modal
    openCreateModal: () => set({
        isOpen: true,
        mode: 'create',
        editingPlan: null,
        error: null
    }),


    setStep(step) {
        set({ step })
    },

    setDirection(direction) {
        set({ direction })
    },

    setPlanData(data) {
        set(st => ({ createPlanData: { ...st.createPlanData, ...data } }))
    },

    openEditModal: (plan) => set({
        isOpen: true,
        mode: 'edit',
        editingPlan: { ...plan },
        error: null
    }),

    openViewModal: (order) => set({
        isOpen: true,
        mode: 'view',
        editingPlan: order,
        error: null
    }),

    createPlan: async (data, slug) => {
        try {
            set({ isSaving: true })
            const res = await axios.post(`/api/plans`, {
                storeId: data.storeId,
                planId: data.planId
            })

            if (!res.data.error) {
                const { fetchStore } = useStore.getState()
                await fetchStore(slug)
                toast.success('Subscrição registrado com sucesso')
                return 'ok'
            }

            toast.success(res.data.error)
            return

        } finally {
            set({ isSaving: false })
        }
    },

    closeModal: () => set({
        createPlanData: undefined,
        isOpen: false,
        mode: 'create',
        editingPlan: null,
        error: null,
        step: 1,
        direction: 1
    }),

    clearError: () => set({ error: null }),
    resetState: () => set(initialState),
}))