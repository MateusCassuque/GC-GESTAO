'use client'

import { useFinance, useOrderStore, useStore } from "@/store"
import { useTransactionsModal } from "./useModal"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check, Loader2 } from "lucide-react"
import { toast } from "sonner"


export default function AutorizarStepAccount() {
    const { contaId, id, type, closeModal, setStep, setContaId } = useTransactionsModal()
    const { contas, isSaving, fetchContas, aproveTransaction } = useFinance()
    const { currentStore } = useStore()
    const { completarEntrega } = useOrderStore()


    useEffect(() => {
        if (currentStore?.id) {
            if (!contas.length)
                fetchContas(currentStore.id)
        }
    }, [currentStore])

    const handleAProve = async () => {
        if (currentStore?.id && id) {
            if (type === 'COMPLETE_ORDER') {
                const res = await completarEntrega(id, contaId)
                if (res) closeModal()

            } else if (type === 'AUTORIZAR') {
                const res = await aproveTransaction(currentStore.id, id, contaId)
                if (res) closeModal()
            }
        } else {
            toast.warning('ID não fornecido, actualiza a página')
        }
    }

    return (
        <>
            <div className="grid grid-cols-1 gap-4 my-4">
                <div
                    key={'caixa'}
                    onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                        setContaId(undefined)
                        // setStep(6)
                    }}
                    className={`p-4 border overflow-auto text-sm text-center rounded-lg cursor-pointer transition hover:bg-card-foreground hover:text-secondary
                                    ${contaId === undefined ? "border-primary bg-primary/10" : "border-gray-200"}`}
                >

                    CAIXA - CASH / LOJA
                </div>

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


                <div className={`flex flex-wrap items-center justify-between`}>
                    {type != 'COMPLETE_ORDER' ? <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            e.preventDefault()
                            setStep(7)
                        }}
                        disabled={isSaving}
                        variant={'outline'} size={'sm'}>
                        <ArrowLeft />
                        {`voltar`.toUpperCase()}
                    </Button> : undefined}

                    <Button
                        className={`${type === 'COMPLETE_ORDER' ? 'w-full' : ''}`}
                        onClick={(e) => {
                            // if (!contaId) return toast.warning('Seleciona uma operação!')
                            e.stopPropagation()
                            e.preventDefault()
                            handleAProve()
                        }}
                        size={'sm'}
                        disabled={isSaving}>
                        {`Confirmar`.toUpperCase()}
                        {isSaving ? <Loader2 className="animate-spin" /> : <Check />}
                    </Button>
                </div>
            </div>
        </>
    )
}
