import { redirect } from 'next/navigation'
import { OrdersTable } from './components/OrdersTable'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { OrderFilters } from './components/OrderFilters'

export default async function PedidosPage() {
    const session = await auth()

    if (!session?.user) {
        redirect('/login')
    }

    // Buscar loja do usuário
    const user = await prisma.user.findUnique({
        where: { email: session.user.email! },
        include: { store: true }
    })

    if (!user?.storeId) {
        return <div>Usuário sem loja associada</div>
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Pedidos</h1>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                    Novo Pedido
                </button>
            </div>

            <OrderFilters storeId={user.storeId} />
            <OrdersTable />
        </div>
    )
}