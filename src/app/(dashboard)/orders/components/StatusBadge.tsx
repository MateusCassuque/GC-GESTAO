import { OrderStatus, DeliveryStatus } from '@prisma/client'

interface StatusBadgeProps {
    status: OrderStatus | DeliveryStatus
    type?: 'order' | 'delivery'
    size?: 'sm' | 'md'
}

const orderStatusConfig = {
    PENDENTE: { color: 'bg-yellow-100 text-yellow-800', label: 'Pendente' },
    CONFIRMADA: { color: 'bg-blue-100 text-blue-800', label: 'Confirmada' },
    EM_PREPARACAO: { color: 'bg-purple-100 text-purple-800', label: 'Em Preparação' },
    PRONTA: { color: 'bg-green-100 text-green-800', label: 'Pronta' },
    EM_ENTREGA: { color: 'bg-indigo-100 text-indigo-800', label: 'Em Entrega' },
    ENTREGUE: { color: 'bg-green-100 text-green-800', label: 'Entregue' },
    CANCELADA: { color: 'bg-red-100 text-red-800', label: 'Cancelada' }
}

const deliveryStatusConfig = {
    ATRIBUIDA: { color: 'bg-blue-100 text-blue-800', label: 'Atribuída' },
    EM_ENTREGA: { color: 'bg-indigo-100 text-indigo-800', label: 'Em Entrega' },
    ENTREGUE: { color: 'bg-green-100 text-green-800', label: 'Entregue' },
    CANCELADA: { color: 'bg-red-100 text-red-800', label: 'Cancelada' }
}

export function StatusBadge({ status, type = 'order', size = 'md' }: StatusBadgeProps) {
    const config = type === 'order'
        ? orderStatusConfig[status as OrderStatus]
        : deliveryStatusConfig[status as DeliveryStatus]

    const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'

    return (
        <span className={`inline-flex items-center rounded-full ${config.color} ${sizeClasses} font-medium`}>
            {config.label}
        </span>
    )
}