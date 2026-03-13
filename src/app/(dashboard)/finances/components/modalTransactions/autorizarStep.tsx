'use client'

import { useFinance, useStore } from "@/store"
import { useTransactionsModal } from "./useModal"
import { TransactionType } from "@prisma/client"
import { useEffect, useState } from "react"
import { LogoLoading } from "@/components/layout"
import { ITransaction } from "@/types"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check } from "lucide-react"
import { toast } from "sonner"

export const types = [
    // { label: "Entrada", value: "ENTRADA" },
    { label: "Saida", value: "SAIDA" },
    // { label: "Transferência de Contas", value: "TR" },
]
export default function AutorizarStep() {
    const { id, setId, ids, setStep } = useTransactionsModal()
    const { loading, fetchKPI, ledger, despesas, KPI } = useFinance()
    const { currentStore } = useStore()
    const [transa, setTransa] = useState<(ITransaction | undefined)[]>([])

    useEffect(() => {
        if (!ledger.length) fetchKPI(currentStore?.id || '')
    }, [fetchKPI])

    useEffect(() => {

        if (ids?.length) {
            const resMap = ids.map((id) => {
                const tx = ledger.find(tx => tx.id === id)
                if (tx?.id) return tx
            })

            if (resMap?.length) {
                const newRes = resMap.filter(e => {
                    if (e?.id) return e
                })
                setTransa(newRes)
            }
        }
    }, [ledger, ids])

    if (loading) return <LogoLoading />

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {transa.map((t) => (
                    <div
                        key={t?.id}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setId(t?.id || '')
                        }}
                        className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${id === t?.id ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >

                        {`Pedido #${t?.orderId?.substring(0, 8)} 
                        /  ${formatCurrency(t?.amount || 0)} `}
                        / {t?.order?.items.map(it => (<><span>{it.quantity} - {it.product?.name} </span></>))}
                        / #{t?.order?.deliveryAddress}
                    </div>
                ))}


                <Button size={'sm'}
                    onClick={(e) => {
                        if (!id) return toast.warning('Seleciona uma operação!')
                        e.stopPropagation()
                        e.preventDefault()
                        setStep(8)
                    }}>{`Seguir`.toUpperCase()} <ArrowRight /> </Button>
            </div>
        </>
    )
}
