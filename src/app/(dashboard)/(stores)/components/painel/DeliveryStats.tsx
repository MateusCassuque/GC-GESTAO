import { OrderStatus } from "@prisma/client"
import { SectionCard } from "@/components/layout/SectionCard"

export function DeliveryStats({ entregas }: { entregas: { status: OrderStatus, total: number }[] }) {
    const pendentes = entregas?.filter(or => or.status != 'ENTREGUE' && or.status != 'CANCELADA')
    const outros = entregas?.filter(or => or.status === 'ENTREGUE' || or.status === 'CANCELADA')

    return (
        <SectionCard title="Entregas" description="Estado das entregas em curso e concluídas">
            <div className="grid grid-cols-2 gap-3">
                {outros?.map(or => (
                    <div
                        key={or.status}
                        className={`${or.status === 'ENTREGUE' ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : or.status === 'CANCELADA' ? 'bg-red-500/10 text-red-700 dark:text-red-400' : 'bg-orange-500/15 text-orange-700 dark:text-orange-400'} rounded-xl p-3.5`}
                    >
                        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
                            {or.status === 'ENTREGUE' ? 'Realizadas' : or.status === 'CANCELADA' ? 'Falhadas' : 'Pendente'}
                        </p>
                        <strong className="mt-1 block text-2xl font-semibold tabular-nums">{or.total}</strong>
                    </div>
                ))}

                {pendentes?.length ? (
                    <div className="rounded-xl bg-orange-500/15 p-3.5 text-orange-700 dark:text-orange-400">
                        <p className="text-xs font-medium uppercase tracking-wide opacity-80">Pendentes</p>
                        <strong className="mt-1 block text-2xl font-semibold tabular-nums">
                            {pendentes.reduce((acc, p) => acc + p.total, 0)}
                        </strong>
                    </div>
                ) : null
                }
            </div>
        </SectionCard>
    )
}