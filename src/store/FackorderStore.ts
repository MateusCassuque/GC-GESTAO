// store/orderStore.ts
import { create } from 'zustand'
import { OrderFormData } from '@/lib/validations/order'

// Dados mockados
const MOCK_CUSTOMERS = [
    { id: '1', name: 'João Silva', phone: '(11) 99999-1234', address: 'Rua das Flores, 123 - São Paulo' },
    { id: '2', name: 'Maria Oliveira', phone: '(11) 98888-5678', address: 'Av. Paulista, 1000 - São Paulo' },
    { id: '3', name: 'Pedro Santos', phone: '(11) 97777-9012', address: 'Rua Augusta, 500 - São Paulo' },
    { id: '4', name: 'Ana Costa', phone: '(11) 96666-3456', address: 'Rua Oscar Freire, 200 - São Paulo' },
    { id: '5', name: 'Carlos Souza', phone: '(11) 95555-7890', address: 'Av. Brigadeiro, 300 - São Paulo' },
]

const MOCK_PRODUCTS = [
    { id: '1', name: 'Pizza Margherita', price: 45.90, stock: 50 },
    { id: '2', name: 'Pizza Calabresa', price: 49.90, stock: 45 },
    { id: '3', name: 'Pizza Portuguesa', price: 52.90, stock: 30 },
    { id: '4', name: 'Coca-Cola 2L', price: 12.90, stock: 100 },
    { id: '5', name: 'Guaraná 2L', price: 10.90, stock: 80 },
    { id: '6', name: 'Suco de Laranja', price: 8.90, stock: 40 },
    { id: '7', name: 'Brigadeiro', price: 5.90, stock: 200 },
    { id: '8', name: 'Pudim', price: 12.90, stock: 25 },
]

const MOCK_ORDERS = [
    {
        id: '1',
        customerId: '1',
        customer: MOCK_CUSTOMERS[0],
        status: 'PENDENTE',
        total: 98.70,
        items: [
            { id: '1', productId: '1', quantity: 1, price: 45.90, product: MOCK_PRODUCTS[0] },
            { id: '2', productId: '4', quantity: 2, price: 12.90, product: MOCK_PRODUCTS[3] },
            { id: '3', productId: '7', quantity: 3, price: 5.90, product: MOCK_PRODUCTS[6] },
        ],
        createdAt: new Date(2024, 1, 15, 14, 30).toISOString(),
    },
    {
        id: '2',
        customerId: '2',
        customer: MOCK_CUSTOMERS[1],
        status: 'CONFIRMADA',
        total: 152.70,
        items: [
            { id: '4', productId: '2', quantity: 2, price: 49.90, product: MOCK_PRODUCTS[1] },
            { id: '5', productId: '3', quantity: 1, price: 52.90, product: MOCK_PRODUCTS[2] },
        ],
        createdAt: new Date(2024, 1, 15, 15, 45).toISOString(),
    },
    {
        id: '3',
        customerId: '3',
        customer: MOCK_CUSTOMERS[2],
        status: 'EM_PREPARACAO',
        total: 75.60,
        items: [
            { id: '6', productId: '1', quantity: 1, price: 45.90, product: MOCK_PRODUCTS[0] },
            { id: '7', productId: '5', quantity: 1, price: 10.90, product: MOCK_PRODUCTS[4] },
            { id: '8', productId: '6', quantity: 2, price: 8.90, product: MOCK_PRODUCTS[5] },
        ],
        createdAt: new Date(2024, 1, 15, 16, 20).toISOString(),
    },
    {
        id: '4',
        customerId: '4',
        customer: MOCK_CUSTOMERS[3],
        status: 'PRONTA',
        total: 124.80,
        items: [
            { id: '9', productId: '3', quantity: 2, price: 52.90, product: MOCK_PRODUCTS[2] },
            { id: '10', productId: '8', quantity: 1, price: 12.90, product: MOCK_PRODUCTS[7] },
            { id: '11', productId: '4', quantity: 1, price: 12.90, product: MOCK_PRODUCTS[3] },
        ],
        createdAt: new Date(2024, 1, 15, 17, 10).toISOString(),
    },
    {
        id: '5',
        customerId: '5',
        customer: MOCK_CUSTOMERS[4],
        status: 'EM_ENTREGA',
        total: 215.50,
        items: [
            { id: '12', productId: '1', quantity: 3, price: 45.90, product: MOCK_PRODUCTS[0] },
            { id: '13', productId: '2', quantity: 1, price: 49.90, product: MOCK_PRODUCTS[1] },
            { id: '14', productId: '4', quantity: 2, price: 12.90, product: MOCK_PRODUCTS[3] },
            { id: '15', productId: '7', quantity: 4, price: 5.90, product: MOCK_PRODUCTS[6] },
        ],
        createdAt: new Date(2024, 1, 15, 18, 0).toISOString(),
    },
    {
        id: '6',
        customerId: '1',
        customer: MOCK_CUSTOMERS[0],
        status: 'ENTREGUE',
        total: 58.80,
        items: [
            { id: '16', productId: '2', quantity: 1, price: 49.90, product: MOCK_PRODUCTS[1] },
            { id: '17', productId: '5', quantity: 1, price: 10.90, product: MOCK_PRODUCTS[4] },
        ],
        createdAt: new Date(2024, 1, 14, 19, 30).toISOString(),
    },
    {
        id: '7',
        customerId: '2',
        customer: MOCK_CUSTOMERS[1],
        status: 'CANCELADA',
        total: 98.70,
        items: [
            { id: '18', productId: '1', quantity: 1, price: 45.90, product: MOCK_PRODUCTS[0] },
            { id: '19', productId: '4', quantity: 2, price: 12.90, product: MOCK_PRODUCTS[3] },
            { id: '20', productId: '7', quantity: 3, price: 5.90, product: MOCK_PRODUCTS[6] },
        ],
        createdAt: new Date(2024, 1, 14, 20, 15).toISOString(),
    },
    {
        id: '8',
        customerId: '3',
        customer: MOCK_CUSTOMERS[2],
        status: 'PENDENTE',
        total: 135.60,
        items: [
            { id: '21', productId: '3', quantity: 2, price: 52.90, product: MOCK_PRODUCTS[2] },
            { id: '22', productId: '6', quantity: 3, price: 8.90, product: MOCK_PRODUCTS[5] },
            { id: '23', productId: '8', quantity: 1, price: 12.90, product: MOCK_PRODUCTS[7] },
        ],
        createdAt: new Date(2024, 1, 13, 21, 0).toISOString(),
    },
]

interface OrderStore {
    isCreateModalOpen: boolean
    editingOrder: any | null
    customers: typeof MOCK_CUSTOMERS
    products: typeof MOCK_PRODUCTS
    orders: typeof MOCK_ORDERS
    loading: boolean
    setIsCreateModalOpen: (open: boolean) => void
    setEditingOrder: (order: any | null) => void
    fetchCustomers: (search?: string) => Promise<void>
    fetchProducts: (search?: string) => Promise<void>
    createOrder: (data: OrderFormData) => Promise<void>
    // updateOrder: (id: string, data: OrderFormData) => Promise<void>
    deleteOrder: (id: string) => Promise<void>
    fetchOrders: (filters?: { status?: string, date?: string, sort?: string }) => Promise<void>
}

export const useOrderStore = create<OrderStore>((set, get) => ({
    isCreateModalOpen: false,
    editingOrder: null,
    customers: MOCK_CUSTOMERS,
    products: MOCK_PRODUCTS,
    orders: MOCK_ORDERS,
    loading: false,

    setIsCreateModalOpen: (open) => set({ isCreateModalOpen: open, editingOrder: open ? null : null }),

    setEditingOrder: (order) => set({ editingOrder: order, isCreateModalOpen: true }),

    fetchCustomers: async (search = '') => {
        set({ loading: true })
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 500))

        const filtered = MOCK_CUSTOMERS.filter(customer =>
            customer.name.toLowerCase().includes(search.toLowerCase()) ||
            customer.phone.includes(search)
        )

        set({ customers: filtered, loading: false })
    },

    fetchProducts: async (search = '') => {
        set({ loading: true })
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 500))

        const filtered = MOCK_PRODUCTS.filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )

        set({ products: filtered, loading: false })
    },

    createOrder: async (data) => {
        set({ loading: true })
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 1000))

        const newOrder = {
            id: Math.random().toString(36).substr(2, 9),
            customerId: data.customerId,
            customer: data.customerId ? MOCK_CUSTOMERS.find(c => c.id === data.customerId) : data.newCustomer,
            status: data.status,
            total: data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0),
            items: data.items.map((item, index) => ({
                id: `new-${index}`,
                ...item,
                product: MOCK_PRODUCTS.find(p => p.id === item.productId),
            })),
            createdAt: new Date().toISOString(),
        }

        // set(state => ({
        //     orders: [newOrder, ...state.orders],
        //     isCreateModalOpen: false,
        //     loading: false
            
        // }))
    },

    // updateOrder: async (id, data) => {
    //     set({ loading: true })
    //     // Simula delay de rede
    //     await new Promise(resolve => setTimeout(resolve, 1000))

    //     set(state => ({
    //         orders: state.orders.map(order =>
    //             order.id === id
    //                 ? {
    //                     ...order,
    //                     customerId: data.customerId,
    //                     customer: data.customerId ? MOCK_CUSTOMERS.find(c => c.id === data.customerId) : data.newCustomer,
    //                     status: data.status,
    //                     total: data.items.reduce((acc, item) => acc + (item.price * item.quantity), 0),
    //                     items: data.items.map((item, index) => ({
    //                         id: `updated-${index}`,
    //                         ...item,
    //                         product: MOCK_PRODUCTS.find(p => p.id === item.productId),
    //                     })),
    //                 }
    //                 : order
    //         ),
    //         isCreateModalOpen: false,
    //         editingOrder: null,
    //         loading: false
    //     }))
    // },

    deleteOrder: async (id) => {
        set({ loading: true })
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 500))

        set(state => ({
            orders: state.orders.filter(order => order.id !== id),
            loading: false
        }))
    },

    fetchOrders: async (filters = {}) => {
        set({ loading: true })
        // Simula delay de rede
        await new Promise(resolve => setTimeout(resolve, 800))

        let filteredOrders = [...MOCK_ORDERS]

        if (filters.status && filters.status !== 'all') {
            filteredOrders = filteredOrders.filter(order => order.status === filters.status)
        }

        if (filters.date && filters.date !== 'all') {
            const today = new Date()
            const todayStr = today.toDateString()

            filteredOrders = filteredOrders.filter(order => {
                const orderDate = new Date(order.createdAt).toDateString()

                if (filters.date === 'today') {
                    return orderDate === todayStr
                }
                if (filters.date === 'week') {
                    const weekAgo = new Date(today.setDate(today.getDate() - 7))
                    return new Date(order.createdAt) >= weekAgo
                }
                if (filters.date === 'month') {
                    const monthAgo = new Date(today.setMonth(today.getMonth() - 1))
                    return new Date(order.createdAt) >= monthAgo
                }
                return true
            })
        }

        if (filters.sort) {
            filteredOrders.sort((a, b) => {
                if (filters.sort === 'date') {
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
                }
                if (filters.sort === 'total') {
                    return b.total - a.total
                }
                if (filters.sort === 'status') {
                    return a.status.localeCompare(b.status)
                }
                return 0
            })
        }

        set({ orders: filteredOrders, loading: false })
    },
}))