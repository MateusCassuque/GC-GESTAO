import { create } from 'zustand'

interface Delivery {
    id: string
    order: any
    deliveryManId: string
    deliveryMan: any
    status: string
}

interface DeliveryState {
    deliveries: Delivery[]
    selectedDelivery: Delivery | null
    setDeliveries: (d: Delivery[]) => void
    selectDelivery: (d: Delivery) => void
    startDelivery: (id: string) => void
    completeDelivery: (id: string) => void
}

export const useDeliveryStore = create<DeliveryState>(set => ({
    deliveries: [
        {
            id: 'd1',
            order: { id: 'o1', total: 1500, customer: { name: 'Mateus', address: 'Av. Luanda' } },
            deliveryManId: 'u2',
            deliveryMan: { name: 'Carlos' },
            status: 'ATRIBUIDA'
        },
        {
            id: 'd2',
            order: { id: 'o2', total: 2800, customer: { name: 'Ana', address: 'Rua 21 de Janeiro' } },
            deliveryManId: 'u3',
            deliveryMan: { name: 'Pedro' },
            status: 'EM_ENTREGA'
        }
    ],
    selectedDelivery: null,
    setDeliveries: (deliveries) => set({ deliveries }),
    selectDelivery: (delivery) => set({ selectedDelivery: delivery }),
    startDelivery: (id) => set(state => ({
        deliveries: state.deliveries.map(d => d.id === id ? { ...d, status: 'EM_ENTREGA' } : d)
    })),
    completeDelivery: (id) => set(state => ({
        deliveries: state.deliveries.map(d => d.id === id ? { ...d, status: 'ENTREGUE' } : d)
    }))
}))