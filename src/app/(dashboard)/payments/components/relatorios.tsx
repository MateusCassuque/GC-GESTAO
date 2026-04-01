"use client"

import { DollarSign, ArrowDown, Clock } from "lucide-react"
import { StatCard } from "@/components/admin/stat-card"
import { formatCurrency } from "@/lib/utils"
import { ChartLine } from "@/components/shared/graficLine"
import { usePayments } from "@/store/plan"
import GraficComparation from "./graficExpenses"
import { UsersByRoleTable } from "../../(stores)/components/UsersByRoleTable"




export default function PaymentRelatorio() {
    const { KPI } = usePayments()

    return (
        <div className="">
            {/* Cards Financeiros */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <StatCard
                    icon={Clock}
                    title="Total Pendente"
                    value={formatCurrency(KPI?.payments.find(p => p.status === 'PENDING')?.total || 0)}
                    delay={0.1}
                    description={<>
                        <p className="text-sm p-1">
                            <span className="font-medium">{KPI?.payments.filter(p => p.status === 'PENDING').reduce((acc, py) => acc + py.count, 0)}</span>
                            &nbsp; <span className="italic">Pagamentos</span>
                        </p>
                    </>}
                    mode="panding"
                />

                <StatCard
                    icon={ArrowDown}
                    title="Total de Receitas"
                    value={formatCurrency(KPI?.payments.find(p => p.status === 'CONFIRMED')?.total || 0)}
                    delay={0.2}
                    description={<>
                        <p className="text-sm p-1">
                            <span className="font-medium">{KPI?.payments.filter(p => p.status === 'CONFIRMED').reduce((acc, py) => acc + py.count, 0)}</span>
                            &nbsp; <span className="italic">Pagamentos</span>
                        </p>
                    </>}
                    mode="success"
                    up
                />

                <StatCard
                    icon={DollarSign}
                    title="Total de Pagamentos"
                    value={formatCurrency(KPI?.payments.reduce((acc, py) => acc + (py.total || 0), 0) || 0)}
                    delay={0.3}
                    description={<>
                        <p className="text-sm p-1">
                            <span className="font-medium">{KPI?.payments.reduce((acc, py) => acc + py.count, 0)}</span>
                            &nbsp; <span className="italic">Pagamentos</span>
                        </p>
                    </>}
                />
            </div>


            {KPI?.graphicData ? <ChartLine chartData={KPI.graphicData} /> : null}


            <div className="grid sm:grid-cols-2 mx-auto my-10 gap-4">
                <GraficComparation lista={KPI?.subscriptionsStatus.map(sb => {
                    return {
                        name: sb.status === 'PAST_DUE' ? 'PENDENTE' : sb.status === 'ACTIVE' ? 'ACTIVO' : 'CANCELADO',
                        value: sb.total
                    }
                }) || []} />

                <UsersByRoleTable
                    name="Planos"
                    title="Planos por Quantidade"
                    key={'sbs'}
                    users={KPI?.subscriptions.map(sb => {
                        return {
                            _count: sb.count || 0,
                            role: sb.name
                        }
                    }) || []} />

            </div>
        </div>
    )
}