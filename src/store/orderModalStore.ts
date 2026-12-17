import { create } from 'zustand'
import { OrderWithRelations, OrderFormData, ICustomer, IDeliveryMan, IProduto, } from '@/types'
import axios from 'axios'
import { toast } from 'sonner'
import { useOrderStore } from './ordersStore'
import { useUserStore } from './userStore'
import { useStore } from './useStore'
import { signIn } from 'next-auth/react'


// Interface para o estado do modal
interface OrderModalState {
    // Controle do modal
    isOpen: boolean
    mode: 'create' | 'edit' | 'view' | 'delivery' | 'buy'


    // Dados
    createOrderData?: Partial<OrderFormData>
    editingOrder: OrderWithRelations | null
    customers: ICustomer[]
    deliveryMans: IDeliveryMan[]
    products: IProduto[]
    product?: IProduto
    customerId?: string

    // UI States
    step: number
    direction: number,
    isLoading: boolean
    isSaving: boolean
    error: string | null

    // Paginação e filtros (opcional)
    customerPage: number
    customerTotalPages: number
    productPage: number
    productTotalPages: number
    productSearch: string
}

// Interface das ações
interface OrderModalActions {
    // Controle do modal
    openCreateModal: () => void
    openBuyModal: (customerId: string, product: IProduto) => void
    openEditModal: (order: OrderWithRelations) => void
    openViewModal: (order: OrderWithRelations) => void
    openDeliveryAssignment: (order: OrderWithRelations) => void
    closeModal: () => void

    // Carregamento de dados
    loadCustomers: (storeId: string, page?: number, search?: string) => Promise<void>
    loadDeliverys: (storeId: string, page?: number, search?: string) => Promise<void>
    loadProducts: (storeId: string, page?: number, search?: string) => Promise<void>

    // CRUD operations
    buy: (storeId: string, data: OrderFormData) => Promise<void | { email: string, password: string }>
    createOrder: (storeId: string, data: OrderFormData) => Promise<void>
    updateOrder: (orderId: string, delivery: string, data: Partial<OrderFormData>) => Promise<void>

    // Gerenciamento de estado
    setOrderData: (data: Partial<OrderFormData>) => void
    setProductSearch: (search: string) => void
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
    editingOrder: null,
    products: [],
    customers: [],
    deliveryMans: [],
    isLoading: false,
    isSaving: false,
    error: null,
    customerPage: 1,
    customerTotalPages: 1,
    productPage: 1,
    productTotalPages: 1,
    productSearch: '',
}

export const useOrderModalStore = create<OrderModalState & OrderModalActions>((set, get) => ({
    ...initialState,

    // Controle do modal
    openCreateModal: () => set({
        isOpen: true,
        mode: 'create',
        editingOrder: null,
        createOrderData: undefined,
        product: undefined,
        error: null
    }),


    setStep(step) {
        set({ step })
    },

    setDirection(direction) {
        set({ direction })
    },

    setOrderData(data) {
        set(st => ({ createOrderData: { ...st.createOrderData, ...data } }))
    },

    openEditModal: (order) => set({
        isOpen: true,
        mode: 'edit',
        editingOrder: order,
        createOrderData: undefined,
        product: undefined,
        error: null
    }),

    openBuyModal: (customerId, product) => set({
        isOpen: true,
        mode: 'buy',
        customerId,
        product,
        createOrderData: undefined,
        error: null
    }),

    openViewModal: (order) => set({
        isOpen: true,
        mode: 'view',
        editingOrder: order,
        createOrderData: undefined,
        error: null
    }),

    openDeliveryAssignment: (order) => set({
        isOpen: true,
        mode: 'delivery',
        editingOrder: order,
        createOrderData: undefined,
        error: null
    }),

    closeModal: () => set({
        createOrderData: undefined,
        isOpen: false,
        mode: 'create',
        editingOrder: null,
        error: null,
        step: 1,
        direction: 1,
        product:undefined,
    }),

    // Carregar clientes com paginação e busca
    loadCustomers: async (storeId: string, page = 1, search = '') => {
        const currentSearch = search
        set({ isLoading: true, error: null })
        try {
            const params = new URLSearchParams({
                storeId,
                page: page.toString(),
                limit: '20',
                ...(currentSearch && { search: currentSearch })
            })

            const response = await axios.get(`/api/customers?${params}`)

            if (response.data.success) {
                set({
                    customers: response.data.data,
                    customerPage: page,
                    customerTotalPages: response.data.totalPages || 1,
                })
            }
        } catch (error) {
            console.error('Erro ao carregar clientes:', error)
            set({ error: 'Erro ao carregar clientes' })
            toast.error('Erro ao carregar clientes')
        } finally {
            set({ isLoading: false })
        }
    },

    // Carregar delivers com paginação e busca
    loadDeliverys: async (storeId: string, page = 1, search = '') => {
        const currentSearch = search
        set({ isLoading: true, error: null })
        try {
            const params = new URLSearchParams({
                storeId,
                page: page.toString(),
                // limit: '20',
                ...(currentSearch && { search: currentSearch })
            })

            const response = await axios.get(`/api/deliveryman?${params}`)

            if (response.data.success) {
                set({
                    deliveryMans: response.data.data,
                })
            }
        } catch (error) {
            console.error('Erro ao carregar clientes:', error)
            set({ error: 'Erro ao carregar clientes' })
            toast.error('Erro ao carregar clientes')
        } finally {
            set({ isLoading: false })
        }
    },

    // Carregar produtos com paginação e busca
    loadProducts: async (storeId: string, page = 1, search = '') => {
        const { productSearch } = get()
        const currentSearch = search || productSearch

        set({ isLoading: true, error: null })
        try {
            const params = new URLSearchParams({
                storeId,
                page: page.toString(),
                limit: '20',
                ...(currentSearch && { search: currentSearch })
            })

            const response = await axios.get(`/api/stock?${params}`)

            if (response.data.success) {
                set({
                    products: response.data.data,
                    productPage: page,
                    productTotalPages: response.data.totalPages || 1,
                    productSearch: currentSearch
                })
            }
        } catch (error) {
            console.error('Erro ao carregar produtos:', error)
            set({ error: 'Erro ao carregar produtos' })
            toast.error('Erro ao carregar produtos')
        } finally {
            set({ isLoading: false })
        }
    },

    // Criar pedido
    createOrder: async (storeId: string, data: OrderFormData) => {
        set({ isSaving: true, error: null })
        try {
            const response = await axios.post('/api/orders', { storeId, ...data })

            if (response.data.success) {
                toast.success('Pedido criado com sucesso!')
                get().closeModal()
                set({ createOrderData: undefined })
                useOrderStore.getState().fetchOrders(storeId, true)
                useOrderStore.getState().fetchOrdersKPi(storeId)
            } else {
                toast.error(response.data.error)
            }
        } catch (error) {
            console.error('Erro ao criar pedido:', error)
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.error || 'Erro ao criar pedido'
                : 'Erro ao criar pedido'
            set({ error: errorMessage })
            toast.error(errorMessage)
        } finally {
            set({ isSaving: false })
        }
    },

    // Criar pedido
    buy: async (storeId: string, data: OrderFormData) => {
        set({ isSaving: true, error: null })
        try {
            const response = await axios.post('/api/orders', { storeId, ...data })

            if (response.data.success) {
                toast.success('Pedido criado com sucesso!')
                const { currentUser, authenticateUser } = useUserStore.getState()
                if (currentUser?.id) {
                    useOrderStore.getState().fetchOrders(storeId)
                } else {
                    const email = response.data.data.customer.user.email
                    const password = 'tudoAqui123#'

                    await signIn('credentials', {
                        email,
                        password,
                        redirect: false,
                    })

                    await authenticateUser()
                }
                
                set({ createOrderData: undefined })
                get().closeModal()
                return
            } else {
                toast.error(response.data.error)
            }
        } catch (error) {
            console.error('Erro ao criar pedido:', error)
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.error || 'Erro ao criar pedido'
                : 'Erro ao criar pedido'
            set({ error: errorMessage })
            toast.error(errorMessage)
        } finally {
            set({ isSaving: false })
        }
    },

    // Atualizar pedido
    updateOrder: async (orderId: string, deliveryId, data: Partial<OrderFormData>) => {
        set({ isSaving: true, error: null })
        try {
            const response = await axios.put(`/api/orders/${orderId}`, { ...data, deliveryId })

            if (response.data.success) {
                toast.success('Pedido atualizado com sucesso!')
                get().closeModal()
                const storeId = useStore.getState().currentStore?.id
                if (storeId) {
                    useOrderStore.getState().fetchOrders(storeId, true)
                    useOrderStore.getState().fetchOrdersKPi(storeId)
                }
            } else {
                throw new Error(response.data.error || 'Erro ao atualizar pedido')
            }
        } catch (error) {
            console.error('Erro ao atualizar pedido:', error)
            const errorMessage = axios.isAxiosError(error)
                ? error.response?.data?.error || 'Erro ao atualizar pedido'
                : 'Erro ao atualizar pedido'
            set({ error: errorMessage })
            toast.error(errorMessage)
        } finally {
            set({ isSaving: false })
        }
    },

    setProductSearch: (search) => set({ productSearch: search }),
    clearError: () => set({ error: null }),
    resetState: () => set(initialState),
}))

// Selectors otimizados
export const useOrderModal = () => {
    const store = useOrderModalStore()

    return {
        // Estado
        isOpen: store.isOpen,
        mode: store.mode,
        editingOrder: store.editingOrder,
        deliveryMans: store.deliveryMans,
        customers: store.customers,
        customerId: store.customerId,
        products: store.products,
        product: store.product,
        isLoading: store.isLoading,
        isSaving: store.isSaving,
        error: store.error,
        customerPage: store.customerPage,
        customerTotalPages: store.customerTotalPages,
        productPage: store.productPage,
        productTotalPages: store.productTotalPages,
        productSearch: store.productSearch,
        step: store.step,
        direction: store.direction,

        // Ações
        openCreateModal: store.openCreateModal,
        openEditModal: store.openEditModal,
        openBuyModal: store.openBuyModal,
        openViewModal: store.openViewModal,
        openDeliveryAssignment: store.openDeliveryAssignment,
        closeModal: store.closeModal,

        loadCustomers: store.loadCustomers,
        loadDeliverys: store.loadDeliverys,
        loadProducts: store.loadProducts,

        createOrder: store.createOrder,
        buy: store.buy,
        updateOrder: store.updateOrder,
        setProductSearch: store.setProductSearch,
        setStep: store.setStep,
        setDirection: store.setDirection,
        clearError: store.clearError,
        resetState: store.resetState,
    }
}

// Hook para modo de criação (mais simples)
export const useCreateOrderModal = () => {
    const {
        isOpen,
        createOrderData,
        openCreateModal,
        setOrderData,
        closeModal,
        customers,
        products,
        isLoading,
        isSaving,
        loadCustomers,
        loadProducts,
        createOrder,
        error,
        clearError
    } = useOrderModalStore()

    return {
        isOpen,
        openModal: openCreateModal,
        closeModal,
        customers,
        products,
        isLoading,
        isSaving,
        loadCustomers,
        loadProducts,
        createOrder,
        error,
        clearError,
        createOrderData,
        setOrderData
    }
}

// Hook para modo de edição
export const useEditOrderModal = () => {
    const {
        isOpen,
        mode,
        editingOrder,
        openEditModal,
        closeModal,
        customers,
        products,
        isLoading,
        isSaving,
        loadCustomers,
        loadProducts,
        updateOrder,
        error,
        clearError
    } = useOrderModalStore()

    return {
        isOpen,
        mode,
        editingOrder,
        openModal: openEditModal,
        closeModal,
        customers,
        products,
        isLoading,
        isSaving,
        loadCustomers,
        loadProducts,
        updateOrder,
        error,
        clearError,
    }
}