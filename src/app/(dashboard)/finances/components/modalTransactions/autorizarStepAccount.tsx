'use client'

import { useFinance, useStore } from "@/store"
import { useTransactionsModal } from "./useModal"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check } from "lucide-react"
import { toast } from "sonner"


export default function AutorizarStepAccount() {
    const { contaId, setBankName, setStep, setContaId } = useTransactionsModal()
    const { contas, fetchContas } = useFinance()
    const { currentStore } = useStore()


    useEffect(() => {
        if (currentStore?.id) {
            if (!contas.length)
                fetchContas(currentStore.id)
        }
    }, [currentStore])



    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                {contas.map((t) => (
                    <div
                        key={t.id}
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setContaId(t.id)
                            // setStep(6)
                        }}
                        className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${contaId === t.id ? "border-primary bg-primary/10" : "border-gray-200"}`}
                    >

                        {t.bankName?.toUpperCase()} - {t.name.toUpperCase()}
                    </div>
                ))}


                <div className="flex flex-wrap items-center justify-between">
                    <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setStep(7)
                        }}
                        variant={'outline'} size={'sm'}>
                        <ArrowLeft />
                        {`voltar`.toUpperCase()}
                    </Button>

                    <Button
                        onClick={(e) => {
                            if (!contaId) return toast.warning('Seleciona uma operação!')

                            e.stopPropagation()
                            e.preventDefault()
                            setStep(8)
                        }}
                        size={'sm'}>
                        {`Confirmar`.toUpperCase()}
                        <Check />
                    </Button>
                </div>
            </div>
        </>
    )
}
