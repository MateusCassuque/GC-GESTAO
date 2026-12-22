import axios from 'axios'
import { toast } from 'sonner'
import { create } from 'zustand'
import { useDashboardStore } from '@/store/stock/dashboard-store'
import { IProduto, IProdutoCreate } from '@/types'
import { IStockDelivery, IStockList } from '@/types/deliveryStock'
import type { ProductViabilityInput } from '@/lib/product-viability'
import { useUserStore } from './userStore'



interface StockState {
    stockDelivery: IStockList[]
    stockDeliveryMan: IStockDelivery[]

    products: IProduto[]
    currentProduct?: IProduto
    productError?: string | null
    activeProductId?: string

    loading: boolean
    productsLoading: boolean
    productLoading: boolean
    totalPendente: number

    kpi?: {
        totalProducts: number,
        lowStockProducts: number,
        totalStock: number
        totalVendido: number
        receitas: number,
        lucros: number,
    },

    deliveryStockkpi?: {
        totalDeliverys: number,
        totalConsigned: number,
        totalUnidades: number
        totalPendente: number

        totalDevolvido: number,
        deliverySalles: number,
        deliverySallesValue: number,

        totalFacturado:number
        totalpendente:number
    },

    fetchKPI: (storeId: string) => Promise<void>
    fetchProducts: (storeId: string) => Promise<void>
    getProduct: (id: string) => Promise<void>
    fetchDeliveryKPI: (storeId: string) => Promise<void>
    fetchStockDelivery: (storeId: string) => Promise<void>
    getDeliveryManStock: (id: string) => Promise<void>
    getDeliveryManKPI: (id: string) => Promise<void>

    updateProduct: (id: string, data: Partial<IProdutoCreate>) => Promise<void | string>
    recalculateViability: (
        id: string,
        data: ProductViabilityInput
    ) => Promise<{ success: boolean; error?: string }>
    createProduct: (data: IProdutoCreate) => Promise<void | string>
    toggleActive: (id: string) => Promise<void>

    adjustStock: (id: string, amount: number) => Promise<void | boolean>

    assignStockToDeliveryMan: (deliveryManId: string, productId: string, quantity: number, storeId: string) => Promise<void | string>
    transferStockTo: (stockId: string, deliveryManId: string, quantity: number, storeId: string) => Promise<void | string>
    returnStock: (stockId: string, quantity: number, storeId: string) => Promise<void | string>

    createImages: (url: string, fileId: string, productid: string, position: number) => Promise<void | string>
}

let latestProductRequest = 0

export const useStock = create<StockState>((set, get) => ({
    products: [],
    loading: false,
    productsLoading: false,
    productLoading: false,
    productError: null,
    stockDelivery: [],
    stockDeliveryMan: [],
    totalPendente: 0,

    fetchProducts: async (storeId) => {
        set({ loading: true, productsLoading: true })
        try {
            const res = await axios.get(`/api/store/${storeId}/stock`)
            if (res.data.success) set({ products: res.data.data })
        } finally { set({ loading: false, productsLoading: false }) }
    },

    getProduct: async (productId) => {
        const requestId = ++latestProductRequest
        set({
            loading: true,
            productLoading: true,
            productError: null,
            activeProductId: productId,
        })
        try {
            const res = await axios.get(`/api/stock/${productId}`)
            if (requestId !== latestProductRequest) return

            const payload = res.data
            const product = payload?.data ?? payload
            if (payload?.success !== false && product?.id) {
                set({ currentProduct: product, productError: null })
            } else {
                set(state => ({
                    ...(state.currentProduct?.id === productId
                        ? {}
                        : { currentProduct: undefined }),
                    productError: payload?.error || 'Produto não encontrado',
                }))
            }
        } catch {
            if (requestId !== latestProductRequest) return
            set(state => ({
                ...(state.currentProduct?.id === productId
                    ? {}
                    : { currentProduct: undefined }),
                productError: 'Não foi possível carregar os dados do produto',
            }))
        } finally {
            if (requestId === latestProductRequest) {
                set({ loading: false, productLoading: false })
            }
        }
    },

    fetchKPI: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/stock/kpi?${params}`)
            if (res.data.success) set({ kpi: res.data.data })
        } finally { set({ loading: false }) }
    },

    fetchDeliveryKPI: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/stock/delivery/kpi?${params}`)
            if (res.data.success) set({ deliveryStockkpi: res.data.data })
        } finally { set({ loading: false }) }
    },

    fetchStockDelivery: async (storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ storeId })
            const res = await axios.get(`/api/stock/delivery?${params}`)
            if (res.data.success) {
                set({ stockDelivery: res.data.data.dlyStock })
                set({ totalPendente: res.data.data.totalPendente })
            }
        } finally { set({ loading: false }) }
    },

    createProduct: async (data) => {
        set({ loading: true })
        try {
            const res = await axios.post('/api/stock', data)
            
            if (res.data.success) {
                toast.success('Stock adicionado com sucesso✅', { position: 'top-center' })
                const { fetchKpis } = useDashboardStore.getState()
                await fetchKpis(data.storeId)
                return 'ok'
            }

            toast.error(res.data.error, { position: 'top-center' })
            return
        } catch (er) {
            toast.error('Erro no Servidor', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    updateProduct: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/stock/${id}`, data)
            if (res.data.success) {
                const { authenticateUser } = useUserStore.getState()
                await authenticateUser(true)
                toast.success('Stock Ajustado com sucesso✅', { position: 'top-center' })
                return 'ok'
            } else {
                toast.error(res.data.error, { position: 'top-center' })
            }
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    recalculateViability: async (id, data) => {
        set({ loading: true })
        try {
            const res = await axios.post(`/api/stock/${id}/viability`, data)
            if (res.data?.success) {
                await get().getProduct(id)
                return { success: true }
            }
            return {
                success: false,
                error: res.data?.error || 'Não foi possível guardar a viabilidade.',
            }
        } catch (er) {
            const message = axios.isAxiosError(er)
                ? (er.response?.data as { error?: string } | undefined)?.error
                : undefined
            return {
                success: false,
                error: message || 'Erro ao guardar a viabilidade.',
            }
        } finally {
            set({ loading: false })
        }
    },

    toggleActive: async (id) => {
        set({ loading: true })
        try {
            const res = await axios.delete(`/api/stock/${id}`)
            if (res.data?.success === false) {
                toast.error(res.data.error || 'Erro ao actualizar o estado do produto', { position: 'top-center' })
                return
            }
            const nextActive = typeof res.data?.isActive === 'boolean' ? res.data.isActive : undefined
            set(state => ({
                products: state.products.map(p => p.id === id
                    ? { ...p, isActive: nextActive ?? !p.isActive }
                    : p)
            }))
            toast.success(nextActive === false ? 'Produto desactivado' : 'Produto activado', { position: 'top-center' })
        } catch (er) {
            toast.error('Erro ao actualizar o estado do produto', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    adjustStock: async (id, amount) => {
        set({ loading: true })
        try {
            const res = await axios.put(`/api/stock/${id}`, { stock: amount })
            if (res.data.success) {
                await useStock.getState().fetchProducts(id)
                toast.success('Stock ajustado com sucesso✅', { position: 'top-center' })
                return res.data.success
            }

        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    assignStockToDeliveryMan: async (deliveryManId, productId, quantity, storeId) => {
        set({ loading: true })
        try {
            const res = await axios.post(`/api/stock/delivery`, { deliveryManId, productId, quantity })
            if (res.data.success) {
                const { fetchStockDelivery } = get()
                await fetchStockDelivery(storeId)
                toast.success('Stock atribuido com sucesso✅', { position: 'top-center' })
                return 'ok'
            }
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    transferStockTo: async (id, deliveryManId, quantity, storeId) => {
        set({ loading: true })
        try {
            const res = await axios.patch(`/api/stock/delivery/${id}`, { deliveryManId, quantity })
            if (res.data.success) {
                const { fetchStockDelivery } = get()
                await fetchStockDelivery(storeId)
                toast.success('Stock transferido com sucesso✅', { position: 'top-center' })
                return 'ok'
            } else (
                toast.error(res.data.error)
            )
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    returnStock: async (id, quantity, storeId) => {
        set({ loading: true })
        try {
            const params = new URLSearchParams({ quantity: `${quantity}` })

            const res = await axios.delete(`/api/stock/delivery/${id}?${params}`)
            if (res.data.success) {
                const { fetchStockDelivery } = get()
                await fetchStockDelivery(storeId)
                toast.success('Stock devolvido com sucesso✅', { position: 'top-center' })
                return 'ok'
            } else (
                toast.error(res.data.error)
            )
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    createImages: async (url, fileId, productid, position) => {
        set({ loading: true })
        try {

            const res = await axios.post(`/api/stock/${productid}/img`, { url, fileId, position })
            if (res.data.success) {
                // const { fetchProducts } = get()
                // await fetchProducts(productid)
                toast.success('Imagem salva com sucesso✅', { position: 'top-center' })
                return 'ok'
            } else (
                toast.error(res.data.error)
            )
        } catch (er) {
            toast.error('Erro ao ajustar Stock', { position: 'top-center' })
        } finally { set({ loading: false }) }
    },

    getDeliveryManStock: async (id) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/stock/delivery/${id}`)
            if (res.data.success) set({ stockDeliveryMan: res.data.data })
        } finally { set({ loading: false }) }
    },

    getDeliveryManKPI: async (id) => {
        set({ loading: true })
        try {
            const res = await axios.get(`/api/stock/kpi/${id}`)
            if (res.data.success) set({ deliveryStockkpi: res.data.data })
        } finally { set({ loading: false }) }
    },
}))