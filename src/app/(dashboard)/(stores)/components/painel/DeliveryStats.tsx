import { OrderStatus } from "@prisma/client"

export function DeliveryStats({ entregas }: { entregas: { status: OrderStatus, total: number }[] }) {
    const pendentes = entregas?.filter(or => or.status != 'ENTREGUE' && or.status != 'CANCELADA')
    const outros = entregas?.filter(or => or.status === 'ENTREGUE' || or.status === 'CANCELADA')

    return (
        <div className="p-4 rounded-2xl border">
            <h3 className="font-semibold mb-4">Entregas</h3>

            <div className="grid grid-cols-2 gap-3">
                {outros?.map(or => (
                    <div className={`${or.status === 'ENTREGUE' ? 'bg-green-500/10' : or.status === 'CANCELADA' ? 'bg-red-500/10' : 'bg-orange-500/25'} p-3 rounded-xl`}>
                        <p>{or.status === 'ENTREGUE' ? 'Realizadas' : or.status === 'CANCELADA' ? 'Falhadas' : 'Pendente'}</p>
                        <strong>{or.total}</strong>
                    </div>
                ))}

                {pendentes?.length ? <div className={`bg-orange-500/25 p-3 rounded-xl`}>
                    <p>Pendentes</p>
                    <strong>{pendentes.reduce((acc, p) => acc + p.total, 0)}</strong>
                </div> : null
                }
            </div>
        </div>
    )
}