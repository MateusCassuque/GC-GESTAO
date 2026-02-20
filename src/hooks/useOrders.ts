import { useOrderStore } from '@/store/useOrderStore'
import { useCallback, useEffect } from 'react'
import { OrderStatus } from '@prisma/client'

export function useOrder() {
    const {
        orders,
        selectedOrder,
        customers,
        products,
        filters,
        pagination,
        loading,
        error,

        fetchOrders,
        fetchOrderById,

        createOrder,
        updateOrder,
        deleteOrder,
        updateOrderStatus,

        fetchCustomers,
        fetchProducts,

        setFilters,
        
        resetFilters,
        clearSelectedOrder,
        clearError,
    } = useOrderStore()

    // Hook para carregar pedidos com filtros atuais
    const loadOrders = useCallback(() => {
        return fetchOrders(filters)
    }, [fetchOrders, filters])

    // Hook para carregar pedido por ID
    const loadOrderById = useCallback((id: string) => {
        return fetchOrderById(id)
    }, [fetchOrderById])

    // Hook para criar pedido
    const handleCreateOrder = useCallback(async (data: any) => {
        const result = await createOrder(data)
        return result
    }, [createOrder])

    // Hook para atualizar pedido
    const handleUpdateOrder = useCallback(async (id: string, data: any) => {
        const result = await updateOrder(id, data)
        return result
    }, [updateOrder])

    // Hook para deletar pedido
    const handleDeleteOrder = useCallback(async (id: string) => {
        const result = await deleteOrder(id)
        return result
    }, [deleteOrder])

    // Hook para atualizar status
    const handleUpdateStatus = useCallback(async (id: string, status: OrderStatus) => {
        const result = await updateOrderStatus(id, status)
        return result
    }, [updateOrderStatus])

    // Hook para carregar clientes
    const loadCustomers = useCallback((storeId: string) => {
        return fetchCustomers(storeId)
    }, [fetchCustomers])

    // Hook para carregar produtos
    const loadProducts = useCallback((storeId: string) => {
        return fetchProducts(storeId)
    }, [fetchProducts])

    // Mudar página
    const goToPage = useCallback((page: number) => {
        setFilters({ page })
    }, [setFilters])

    // Mudar tamanho da página
    const setPageSize = useCallback((pageSize: number) => {
        setFilters({ pageSize, page: 1 })
    }, [setFilters])

    // Filtrar por status
    const filterByStatus = useCallback((status?: OrderStatus) => {
        setFilters({ status, page: 1 })
    }, [setFilters])

    // Filtrar por cliente
    const filterByCustomer = useCallback((customerId?: string) => {
        setFilters({ customerId, page: 1 })
    }, [setFilters])

    // Filtrar por período
    const filterByDate = useCallback((startDate?: Date, endDate?: Date) => {
        setFilters({ startDate, endDate, page: 1 })
    }, [setFilters])

    // Buscar pedidos
    const searchOrders = useCallback((search: string) => {
        setFilters({ search, page: 1 })
    }, [setFilters])

    // Calcular totais
    const getOrderStats = useCallback(() => {
        const totalOrders = pagination.total
        const totalValue = orders.reduce((sum, order) => sum + order.total, 0)
        const averageValue = totalOrders > 0 ? totalValue / totalOrders : 0

        const statusCounts = orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1
            return acc
        }, {} as Record<string, number>)

        return {
            totalOrders,
            totalValue,
            averageValue,
            statusCounts,
        }
    }, [orders, pagination.total])

    // Resetar tudo
    const resetAll = useCallback(() => {
        resetFilters()
        clearSelectedOrder()
        clearError()
    }, [resetFilters, clearSelectedOrder, clearError])

    // Carregar pedidos automaticamente quando os filtros mudarem
    useEffect(() => {
        loadOrders()
    }, [filters.page, filters.pageSize, filters.status, filters.customerId, filters.search])

    return {
        // Dados
        orders,
        selectedOrder,
        customers,
        products,
        filters,
        pagination,
        loading,
        error,

        // Ações de carregamento
        loadOrders,
        loadOrderById,
        loadCustomers,
        loadProducts,

        // Ações de CRUD
        createOrder: handleCreateOrder,
        updateOrder: handleUpdateOrder,
        deleteOrder: handleDeleteOrder,
        updateStatus: handleUpdateStatus,

        // Ações de filtro
        setFilters,
        goToPage,
        setPageSize,
        filterByStatus,
        filterByCustomer,
        filterByDate,
        searchOrders,
        resetFilters,

        // Utilitários
        getOrderStats,
        clearSelectedOrder,
        clearError,
        resetAll,
    }
}