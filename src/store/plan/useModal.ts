import { create } from 'zustand'
import { ISubscriptionCreate, ISubscription, } from '@/types'
import axios from 'axios'
import { toast } from 'sonner'
import { useUserStore } from '../userStore'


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

export interface CreatePlanResult {
    success: boolean
    paymentId?: string
    updated?: boolean
}

// Interface das ações
interface OrderModalActions {
    // Controle do modal
    openCreateModal: () => void
    openUpdateModal: () => void
    openEditModal: (plan: ISubscription) => void
    openViewModal: (order: ISubscription) => void
    closeModal: () => void

    // CRUD operations
    createPlan: (data: ISubscriptionCreate) => Promise<CreatePlanResult>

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
        createPlanData: undefined,
        step: 1,
        direction: 1,
        error: null
    }),

    openUpdateModal: () => set({
        isOpen: true,
        mode: 'edit',
        editingPlan: null,
        createPlanData: undefined,
        step: 1,
        direction: 1,
        error: null
    }),

    openEditModal: (plan) => set({
        isOpen: true,
        mode: 'edit',
        editingPlan: { ...plan },
        createPlanData: undefined,
        step: 1,
        direction: 1,
        error: null
    }),

    openViewModal: (order) => set({
        isOpen: true,
        mode: 'view',
        editingPlan: order,
        error: null
    }),

    createPlan: async (data) => {
        try {
            set({ isSaving: true })
            const res = await axios.post(`/api/plans`, {
                storeId: data.storeId,
                planId: data.planId
            })

            if (res.data?.success) {
                const updated = Boolean(res.data.updated) || get().mode === 'edit'

                // Fecha o modal antes de recarregar o utilizador para evitar transições
                set({
                    isOpen: false,
                    createPlanData: undefined,
                    editingPlan: null,
                    step: 1,
                    direction: 1,
                    mode: 'create',
                    error: null,
                })

                const { authenticateUser } = useUserStore.getState()
                await authenticateUser()

                toast.success(
                    updated
                        ? 'Plano actualizado. Confirma o pagamento para activar.'
                        : 'Subscrição registada. Confirma o pagamento para activar.'
                )
                return {
                    success: true,
                    paymentId: res.data.paymentId as string | undefined,
                    updated
                }
            }

            const errorMessage = res.data?.error || 'Erro ao processar o plano'
            set({ error: errorMessage })
            toast.error(errorMessage)
            return { success: false }
        } catch (error) {
            const errorMessage =
                (error as { response?: { data?: { error?: string } } })?.response?.data?.error ||
                (error as Error).message ||
                'Erro ao processar o plano'
            set({ error: errorMessage })
            toast.error(errorMessage)
            return { success: false }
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
    setStep: (step) => set({ step }),
    setDirection: (direction) => set({ direction }),
    setPlanData: (data) => set(st => ({ createPlanData: { ...st.createPlanData, ...data } })),
}))
