'use client'

import { OrderModal } from './OrderModal'
import { StatusBadge } from './StatusBadge'
import { DeliveryAssignment } from './DeliveryAssignment'
import { formatCurrency } from '@/lib/utils'
import { useState } from 'react'
import { useOrderStore } from '@/store'

export function OrdersTable() {
    const { orders, isLoading, setSelectedOrder } = useOrderStore()
    const [modalOpen, setModalOpen] = useState(false)

    if (isLoading) {
        return <div className="flex justify-center p-8">Carregando...</div>
    }

    return (
        <>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Pedido
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Cliente
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Total
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Entrega
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Ações
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        #{order.id.slice(0, 8)}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900">
                                        {order.customer.name}
                                    </div>
                                    {order.customer.fone && (
                                        <div className="text-sm text-gray-500">
                                            {order.customer.fone}
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <StatusBadge status={order.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {formatCurrency(order.total)}
                                </td>
                                <td className="px-6 py-4">
                                    {order.delivery ? (
                                        <div>
                                            <div className="text-sm text-gray-900">
                                                {order.delivery.deliveryMan?.user.name}
                                            </div>
                                            <StatusBadge
                                                status={order.delivery.status}
                                                type="delivery"
                                                size="sm"
                                            />
                                        </div>
                                    ) : (
                                        <span className="text-sm text-gray-400">
                                            Não atribuída
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                    <button
                                        onClick={() => {
                                            setSelectedOrder(order)
                                            setModalOpen(true)
                                        }}
                                        className="text-indigo-600 hover:text-indigo-900 mr-3"
                                    >
                                        Editar
                                    </button>
                                    {!order.delivery && order.status === 'PRONTA' && (
                                        <DeliveryAssignment orderId={order.id} />
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <OrderModal
                open={modalOpen}
                onClose={() => {
                    setModalOpen(false)
                    setSelectedOrder(null)
                }}
            />
        </>
    )
}