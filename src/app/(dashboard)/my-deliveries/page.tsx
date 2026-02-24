'use client'

import { useDeliveryStore } from '@/store/useDeliveryStore'

export default function MyDeliveries() {
    // const { deliveries, startDelivery, completeDelivery } = useDeliveryStore()

    // useDeliveryRealtime('store1')

    // fake session user u2
    // const myDeliveries = deliveries.filter(d => d.deliveryManId === 'u2')

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Minhas Entregas</h1>
            <div className="space-y-4">
                {/* {myDeliveries.map(d => (
                    <div
                        key={d.id}
                        className="p-4 bg-white rounded shadow flex flex-col sm:flex-row justify-between items-start sm:items-center"
                    >
                        <div className="space-y-1">
                            <div className="font-bold">{d.order.id}</div>
                            <div>{d.order.customer.name}</div>
                            <div>{d.order.total} Kz</div>
                            <div>
                                <span
                                    className={`px-2 py-1 rounded text-white ${d.status === 'ATRIBUIDA'
                                        ? 'bg-blue-500'
                                        : d.status === 'EM_ENTREGA'
                                            ? 'bg-yellow-500'
                                            : 'bg-green-500'
                                        }`}
                                >
                                    {d.status}
                                </span>
                            </div>
                        </div>
                        <div className="space-y-2 mt-2 sm:mt-0">
                            {d.status === 'ATRIBUIDA' && (
                                <button
                                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                                    onClick={() => startDelivery(d.id)}
                                >
                                    Iniciar Entrega
                                </button>
                            )}
                            {d.status === 'EM_ENTREGA' && (
                                <button
                                    className="bg-green-500 text-white px-4 py-2 rounded"
                                    onClick={() => completeDelivery(d.id)}
                                >
                                    Entregue
                                </button>
                            )}
                        </div>
                    </div>
                ))} */}
            </div>
        </div>
    )
}