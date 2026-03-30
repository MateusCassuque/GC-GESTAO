import { OrderStatus, UserRole } from "@prisma/client"

export interface ITop {
    count?: number | null
    sum?: number | null
    id: string
    name: string
}

export interface KPIAdmin {
    totalStores: number,
    totalUsers: number,
    totalClientes: number,
    totalEntregadores: number,
    totalEncomendas: number,

    ordersStatus: {
        _count: {
            status: number
        },
        status: OrderStatus
    }[],

    usersRole: {
        _count: {
            role: number
        },
        role: UserRole
    }[],

    ordersStore: ITop[],
    usersStore: ITop[],
    topCustomer: ITop[],
    topDelivers: ITop[],
    topStores: ITop[],
}